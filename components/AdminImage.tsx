"use client";
import Image from "next/image";
import { useContent } from "@/components/ContentProvider";
import { resolveImageSrc } from "@/lib/resolveImage";

type Props = {
  imgKey: string;
  defaultSrc?: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
};

/**
 * Renders an image that may have been replaced from the admin panel.
 * Unedited images resolve straight to `defaultSrc` with no network round-trip —
 * `overriddenImageKeys` (from ContentProvider) is the live list of blob keys
 * that actually have an uploaded replacement.
 */
export default function AdminImage({ imgKey, defaultSrc, alt, className, width, height, fill, sizes, priority }: Props) {
  const { overriddenImageKeys } = useContent();
  const src = resolveImageSrc(imgKey, defaultSrc, overriddenImageKeys);

  if (!src) return null;

  if (fill) {
    return <Image src={src} alt={alt} fill sizes={sizes} className={className} unoptimized />;
  }
  if (width && height) {
    return <Image src={src} alt={alt} width={width} height={height} className={className} priority={priority} unoptimized />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} loading={priority ? "eager" : "lazy"} />;
}
