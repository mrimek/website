import { NextResponse } from 'next/server';

import { reloadCache } from '../../db/cache';

export async function POST() {
  await reloadCache();
  return NextResponse.json({ ok: true, refreshedAt: new Date().toISOString() });
}
