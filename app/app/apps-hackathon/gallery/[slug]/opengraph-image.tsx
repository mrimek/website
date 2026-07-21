import path from 'path';
import sharp from 'sharp';

import { getSubmissionBySlug, getSubmissions } from '../lib/submissions';

export const runtime = 'nodejs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const GENERIC_OG_IMAGE_PUBLIC_PATH = '/apps-hackathon-lyra-clean.png';

export function generateStaticParams() {
  return getSubmissions().map((submission) => ({ slug: submission.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const submission = getSubmissionBySlug(slug);

  const hasScreenshot = Boolean(submission?.screenshotUrl);
  const sourcePath = path.join(process.cwd(), 'public', submission?.screenshotUrl ?? GENERIC_OG_IMAGE_PUBLIC_PATH);

  // Crop from the top edge (not center) for real app screenshots; the generic card is centered as-is.
  const buffer = await sharp(sourcePath)
    .resize(size.width, size.height, { fit: 'cover', position: hasScreenshot ? 'top' : 'centre' })
    .png()
    .toBuffer();

  return new Response(new Uint8Array(buffer), {
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=3600, immutable',
    },
  });
}
