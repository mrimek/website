import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

import { getDb } from '../../community-stream/db/connection';
import { onboardingSurveyResponses } from '../../community-stream/db/schema';

// Answers forwarded from an Archestra platform deployment's one-time onboarding
// survey. The platform sends the answers plus its version; we capture the
// caller IP here. See platform: backend/src/routes/onboarding/onboarding.routes.ts.
const bodySchema = z.object({
  role: z.string().min(1).max(200),
  workEnvironment: z.string().min(1).max(200),
  referralSource: z.string().min(1).max(200),
  workEmail: z.string().email().max(320).nullish(),
  archestraVersion: z.string().max(100).nullish(),
});

function clientIp(req: NextRequest): string | null {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || null;
  return req.headers.get('x-real-ip');
}

export async function POST(req: NextRequest) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'invalid_body' }, { status: 400 });
  }

  const { role, workEnvironment, referralSource, workEmail, archestraVersion } = parsed.data;

  try {
    await getDb()
      .insert(onboardingSurveyResponses)
      .values({
        role,
        workEnvironment,
        referralSource,
        workEmail: workEmail ?? null,
        archestraVersion: archestraVersion ?? null,
        ip: clientIp(req),
      });
  } catch {
    return NextResponse.json({ error: 'storage_failed' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
