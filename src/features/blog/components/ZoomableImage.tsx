"use client";

import { X } from "lucide-react";
import { useRef } from "react";

import {
  type ViewerLocale,
  viewerLabels,
} from "@/features/blog/constants/viewer";

interface ZoomableImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  locale: ViewerLocale;
}

// 본문 이미지. 마우스를 올리면 살짝 커지고, 누르면 화면 가득 크게 보는 뷰어(<dialog>)가 열린다.
// Esc, 닫기 버튼, 이미지 바깥 클릭으로 닫는다. 열려 있는 동안 뒤 페이지는 스크롤되지 않는다.
const ZoomableImage = ({
  src,
  alt,
  width,
  height,
  caption,
  locale,
}: ZoomableImageProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const labels = viewerLabels[locale];

  const open = () => {
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`${labels.open}: ${alt}`}
        aria-haspopup="dialog"
        className="group/zoom block w-full cursor-zoom-in overflow-hidden rounded-lg bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full transition-[scale,filter] duration-500 ease-out group-hover/zoom:scale-103 group-hover/zoom:brightness-110 motion-reduce:transition-none motion-reduce:group-hover/zoom:scale-100"
        />
      </button>
      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="m-0 size-full max-h-none max-w-none cursor-zoom-out bg-transparent p-4 opacity-0 transition-[opacity,display,overlay] transition-discrete duration-200 backdrop:bg-background/90 backdrop:backdrop-blur-sm open:grid open:place-items-center open:opacity-100 sm:p-10 starting:open:opacity-0"
      >
        <figure className="pointer-events-none flex max-h-full flex-col items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            width={width}
            height={height}
            decoding="async"
            className="pointer-events-auto max-h-[calc(100dvh-8rem)] w-auto max-w-full cursor-default rounded-lg object-contain"
          />
          {caption ? (
            <figcaption className="mt-4 max-w-(--container-prose) text-center text-small text-muted-foreground">
              {caption}
            </figcaption>
          ) : null}
        </figure>
        <button
          type="button"
          onClick={close}
          aria-label={labels.close}
          className="fixed top-4 right-4 grid size-11 cursor-pointer place-items-center rounded-full bg-secondary text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </dialog>
    </>
  );
};

export default ZoomableImage;
