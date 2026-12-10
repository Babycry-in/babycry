'use client';

import type { ImageLoaderProps } from 'next/image';

const CLOUDINARY_UPLOAD_SEGMENT = '/image/upload/';

export default function cloudinaryImageLoader({ src, width }: ImageLoaderProps): string {
  if (!src) return src;

  const normalizedSrc = src.startsWith('http://res.cloudinary.com/')
    ? src.replace('http://', 'https://')
    : src;

  if (
    !normalizedSrc.includes('res.cloudinary.com') ||
    !normalizedSrc.includes(CLOUDINARY_UPLOAD_SEGMENT)
  ) {
    return src;
  }

  const [prefix, suffix] = normalizedSrc.split(CLOUDINARY_UPLOAD_SEGMENT);
  if (!suffix || suffix.startsWith('s--')) {
    return normalizedSrc;
  }

  const firstSegment = suffix.split('/')[0] || '';
  if (/(^|,)(w_|c_)/.test(firstSegment)) {
    return normalizedSrc;
  }

  const transforms = ['f_auto', 'c_limit', `w_${width}`, 'q_auto'].join(',');
  return `${prefix}${CLOUDINARY_UPLOAD_SEGMENT}${transforms}/${suffix}`;
}
