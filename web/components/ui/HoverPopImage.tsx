"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

/** Bust stale CDN/browser caches from earlier Git LFS pointer responses. */
const MEDIA_CACHE = "20261006a";

/** Hold this long on touch before the flyer pops, same as a desktop hover. */
const LONG_PRESS_MS = 1100;
const MOVE_CANCEL_PX = 12;

function mediaSrc(src: string) {
  if (!src.startsWith("/media/")) return src;
  return src.includes("?") ? `${src}&v=${MEDIA_CACHE}` : `${src}?v=${MEDIA_CACHE}`;
}

function FlyerFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-md border border-white/20 bg-bb-obsidian shadow-[0_32px_80px_-16px_rgba(11,15,23,0.7)] ring-1 ring-bb-obsidian/20">
      <div className="relative aspect-[3/4] w-full bg-bb-obsidian sm:aspect-[4/5]">
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          className="object-contain p-1"
          sizes="(max-width:640px) 88vw, 26rem"
        />
      </div>
    </div>
  );
}

/**
 * Cropped thumbnail that pops the full flyer on desktop hover, or after a
 * touch long-press. A short tap still runs `onClick` (open the estate/unit).
 *
 * Served unoptimized from /media so Vercel does not wrap the file in
 * Content-Disposition: attachment (which left typology cards blank).
 */
export function HoverPopImage({
  src,
  alt,
  sizes,
  priority,
  aspectClass = "aspect-[16/10]",
  onClick,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  aspectClass?: string;
  onClick?: () => void;
}) {
  const resolved = mediaSrc(src);
  const [ratio, setRatio] = useState<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const rememberRatio = (img: HTMLImageElement) => {
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      setRatio(img.naturalWidth / img.naturalHeight);
    }
  };

  useEffect(() => {
    const img = frameRef.current?.querySelector("img");
    if (!img) return;
    if (img.complete) rememberRatio(img);
    const onLoad = () => rememberRatio(img);
    img.addEventListener("load", onLoad);
    return () => img.removeEventListener("load", onLoad);
  }, [resolved]);
  const [popped, setPopped] = useState(false);
  const [mounted, setMounted] = useState(false);
  const timer = useRef<number | null>(null);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const poppedRef = useRef(false);
  const suppressClick = useRef(false);

  useEffect(() => setMounted(true), []);

  const clearTimer = () => {
    if (timer.current != null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const endPress = () => {
    clearTimer();
    origin.current = null;
    poppedRef.current = false;
    setPopped(false);
  };

  const desktopAspect = aspectClass
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => (token.includes(":") ? token : `sm:${token}`))
    .join(" ");

  return (
    <div
      ref={frameRef}
      className={`group/media relative w-full touch-manipulation bg-slate-900 select-none [-webkit-touch-callout:none] max-sm:[aspect-ratio:var(--bb-media-ratio,3/4)] ${desktopAspect} ${onClick ? "cursor-pointer" : ""}`}
      style={ratio ? ({ "--bb-media-ratio": String(ratio) } as CSSProperties) : undefined}
      onContextMenu={(event) => event.preventDefault()}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse") return;
        origin.current = { x: event.clientX, y: event.clientY };
        suppressClick.current = false;
        clearTimer();
        timer.current = window.setTimeout(() => {
          suppressClick.current = true;
          poppedRef.current = true;
          setPopped(true);
        }, LONG_PRESS_MS);
      }}
      onPointerMove={(event) => {
        if (!origin.current || poppedRef.current) return;
        const dx = event.clientX - origin.current.x;
        const dy = event.clientY - origin.current.y;
        if (dx * dx + dy * dy > MOVE_CANCEL_PX * MOVE_CANCEL_PX) endPress();
      }}
      onPointerUp={endPress}
      onPointerCancel={endPress}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") endPress();
      }}
      onClick={(event) => {
        if (suppressClick.current) {
          event.preventDefault();
          event.stopPropagation();
          suppressClick.current = false;
          return;
        }
        onClick?.();
      }}
      onKeyDown={
        onClick
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? alt : undefined}
    >
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={resolved}
          alt={alt}
          fill
          unoptimized
          draggable={false}
          className="object-contain sm:object-cover transition-[transform,filter] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/media:scale-[1.04] [@media(hover:hover)_and_(pointer:fine)]:group-hover/media:brightness-90"
          sizes={sizes}
          priority={priority}
          onLoad={(event) => {
            const img = event.currentTarget;
            if (img.naturalWidth > 0 && img.naturalHeight > 0) {
              setRatio(img.naturalWidth / img.naturalHeight);
            }
          }}
        />
      </div>

      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-50 hidden w-[min(22rem,88vw)] -translate-x-1/2 -translate-y-[42%] scale-[0.82] opacity-0 transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)_and_(pointer:fine)]:block [@media(hover:hover)_and_(pointer:fine)]:group-hover/media:pointer-events-auto [@media(hover:hover)_and_(pointer:fine)]:group-hover/media:scale-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover/media:opacity-100 sm:w-[min(26rem,70vw)]"
        aria-hidden
      >
        <FlyerFrame src={resolved} alt={alt} />
      </div>

      {mounted &&
        popped &&
        createPortal(
          <div className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-black/45 p-6">
            <div className="w-[min(22rem,88vw)] sm:w-[min(26rem,70vw)]">
              <FlyerFrame src={resolved} alt={alt} />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
