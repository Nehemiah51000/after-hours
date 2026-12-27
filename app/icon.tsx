import { renderIcon } from '@/utils/renderIcon';

export const size = { width: 48, height: 48 };
export const contentType = 'image/png';

export default function Icon() {
  return renderIcon(size.width);
}
