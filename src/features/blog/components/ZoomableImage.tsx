"use client";

import { X } from "lucide-react";
import { useRef } from "react";

import ImageCaption from "@/features/blog/components/ImageCaption";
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
// Esc, 닫기 버튼, 이미지 바깥 클릭으로 닫는다. 열고 닫을 때 이미지와 배경이 함께 서서히 나타나고 사라진다. 열려 있는 동안 뒤 페이지는 스크롤되지 않는다.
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
          // 이미지 자체를 누른 경우만 빼고 닫는다(바깥 여백·캡션 포함).
          if (!(event.target instanceof HTMLImageElement)) close();
        }}
        className="m-0 size-full max-h-none max-w-none cursor-zoom-out bg-transparent p-0 opacity-0 transition-[opacity,display,overlay] transition-discrete duration-200 backdrop:bg-background/90 backdrop:opacity-0 backdrop:backdrop-blur-sm backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-200 open:opacity-100 open:backdrop:opacity-100 starting:open:opacity-0 starting:open:backdrop:opacity-0"
      >
        {/* 가운데 정렬은 dialog의 열림 상태와 상관없는 안쪽 상자가 맡는다.
            dialog에 open: 정렬을 두면 닫히는 페이드 동안 정렬이 먼저 풀려 이미지가 위로 튄다. */}
        <div className="flex size-full items-center justify-center p-4 sm:p-10">
          <figure className="flex max-h-full flex-col items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              loading="lazy"
              width={width}
              height={height}
              decoding="async"
              className="max-h-[calc(100dvh-8rem)] w-auto max-w-full cursor-default rounded-lg object-contain"
            />
            {caption ? (
              <ImageCaption className="mt-4 max-w-(--container-prose)">
                {caption}
              </ImageCaption>
            ) : null}
          </figure>
        </div>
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
