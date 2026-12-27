import { renderIcon } from '@/utils/renderIcon';

export const dynamicParams = false;

/** Both sizes are generated at build time. */
export function generateStaticParams() {
  return [{ size: '192' }, { size: '512' }];
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ size: string }> },
) {
  const { size } = await params;
  return renderIcon(Number(size));
}
