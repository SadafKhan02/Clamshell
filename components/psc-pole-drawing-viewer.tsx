"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Download,
  Expand,
  Minus,
  Plus,
  RotateCcw,
  ZoomIn,
} from "lucide-react";

export type PscPoleDrawingView = {
  id: string;
  label: string;
  region: { x: number; y: number; width: number; height: number };
  zoomFactor?: number;
};

export type PscPoleProductImage = {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
};

type Point = { x: number; y: number };
type ImageSize = { width: number; height: number };
const controlClass = "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E3D7C8] text-[#4A2D1A] transition-colors hover:bg-[#FAF7F2] disabled:cursor-not-allowed disabled:opacity-40";

function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function getContainedSize(container: ImageSize, source: ImageSize) {
  const ratio = source.width / source.height;
  const width = Math.min(container.width, container.height * ratio);
  return { width, height: width / ratio };
}

function getViewTransform(
  view: PscPoleDrawingView,
  size: ImageSize,
  sourceSize: ImageSize,
) {
  if (view.id === "complete" || !size.width || !size.height) return { zoom: 1, pan: { x: 0, y: 0 } };
  const { width: imageWidth, height: imageHeight } = getContainedSize(size, sourceSize);
  const regionWidth = view.region.width / sourceSize.width;
  const regionHeight = view.region.height / sourceSize.height;
  const fittedZoom = Math.min(
    (size.width * 0.88) / (imageWidth * regionWidth),
    (size.height * 0.88) / (imageHeight * regionHeight),
    24,
  );
  const zoom = Math.min(fittedZoom * (view.zoomFactor ?? 1), 24);
  const centerX = (view.region.x + view.region.width / 2) / sourceSize.width;
  const centerY = (view.region.y + view.region.height / 2) / sourceSize.height;
  const maxX = Math.max(0, (imageWidth * zoom - size.width) / 2);
  const maxY = Math.max(0, (imageHeight * zoom - size.height) / 2);
  return {
    zoom,
    pan: {
      x: Math.max(-maxX, Math.min(maxX, (0.5 - centerX) * imageWidth * zoom)),
      y: Math.max(-maxY, Math.min(maxY, (0.5 - centerY) * imageHeight * zoom)),
    },
  };
}

export function PscPoleDrawingViewer({
  drawingSrc,
  drawingTitle,
  drawingAlt,
  downloadFilename,
  sourceWidth,
  sourceHeight,
  views,
  productImages,
}: {
  drawingSrc?: string;
  drawingTitle: string;
  drawingAlt: string;
  downloadFilename: string;
  sourceWidth?: number;
  sourceHeight?: number;
  views: readonly PscPoleDrawingView[];
  productImages: readonly PscPoleProductImage[];
}) {
  const completeView = views.find(view => view.id === "complete") ?? views[0];
  const viewerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const pointerPoints = useRef(new Map<number, Point>());
  const dragStart = useRef<{ point: Point; pan: Point } | null>(null);
  const pinchStart = useRef<{ distance: number; zoom: number } | null>(null);
  const selectedViewRef = useRef<string>(completeView?.id ?? "");
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [selectedView, setSelectedView] = useState<string>(completeView?.id ?? "");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<Point>({ x: 0, y: 0 });
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState("");
  const [isInteracting, setIsInteracting] = useState(false);
  const [activeContentType, setActiveContentType] = useState<"drawing" | "product">(drawingSrc ? "drawing" : "product");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(drawingSrc ? null : productImages.length ? 0 : null);
  const [productImageSizes, setProductImageSizes] = useState<Record<string, ImageSize>>({});
  const activePhoto = activePhotoIndex === null ? undefined : productImages[activePhotoIndex];
  const activeSource = activeContentType === "drawing" && drawingSrc ? drawingSrc : activePhoto?.src ?? drawingSrc ?? "";
  const activeAlt = activeContentType === "drawing" ? drawingAlt : activePhoto?.alt ?? drawingAlt;
  const activeImageSize = activeContentType === "drawing" && drawingSrc
    ? { width: sourceWidth ?? 1, height: sourceHeight ?? 1 }
    : productImageSizes[activeSource] ?? { width: activePhoto?.width ?? 1, height: activePhoto?.height ?? 1 };
  const activeTitle = activeContentType === "drawing" ? drawingTitle : activePhoto?.caption ?? "Product image";
  const activeDownloadName = activeContentType === "drawing" && drawingSrc
    ? downloadFilename
    : activePhoto?.src.split("/").pop() ?? "product-image";
  const maxCanvasHeight = "900px";

  const fitView = useCallback((view: PscPoleDrawingView, size = canvasSize) => {
    if (!drawingSrc) return;
    selectedViewRef.current = view.id;
    setSelectedView(view.id);
    const transform = getViewTransform(view, size, { width: sourceWidth ?? 1, height: sourceHeight ?? 1 });
    setZoom(transform.zoom);
    setPan(transform.pan);
  }, [canvasSize, drawingSrc, sourceHeight, sourceWidth]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(([entry]) => {
      const size = { width: entry.contentRect.width, height: entry.contentRect.height };
      setCanvasSize(size);
      const view = views.find(item => item.id === selectedViewRef.current);
      if (activeContentType === "drawing" && drawingSrc && view) {
        const transform = getViewTransform(view, size, { width: sourceWidth ?? 1, height: sourceHeight ?? 1 });
        setZoom(transform.zoom);
        setPan(transform.pan);
      }
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [activeContentType, drawingSrc, sourceHeight, sourceWidth, views]);

  useEffect(() => {
    const sync = () => setFullscreen(document.fullscreenElement === viewerRef.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  function updateZoom(next: number) {
    const bounded = Math.max(1, Math.min(24, next));
    setZoom(bounded);
    if (bounded === 1) setPan({ x: 0, y: 0 });
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsInteracting(true);
    const point = { x: event.clientX, y: event.clientY };
    pointerPoints.current.set(event.pointerId, point);
    if (pointerPoints.current.size === 2) {
      const [first, second] = [...pointerPoints.current.values()];
      pinchStart.current = { distance: distance(first, second), zoom };
      dragStart.current = null;
      return;
    }
    if (zoom > 1) dragStart.current = { point, pan };
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!pointerPoints.current.has(event.pointerId)) return;
    const point = { x: event.clientX, y: event.clientY };
    pointerPoints.current.set(event.pointerId, point);
    if (pointerPoints.current.size >= 2 && pinchStart.current) {
      const [first, second] = [...pointerPoints.current.values()];
      updateZoom(pinchStart.current.zoom * distance(first, second) / pinchStart.current.distance);
      return;
    }
    if (!dragStart.current || zoom <= 1) return;
    const { width: imageWidth, height: imageHeight } = getContainedSize(canvasSize, activeImageSize);
    const maxX = Math.max(0, (imageWidth * zoom - canvasSize.width) / 2);
    const maxY = Math.max(0, (imageHeight * zoom - canvasSize.height) / 2);
    setPan({
      x: Math.max(-maxX, Math.min(maxX, dragStart.current.pan.x + point.x - dragStart.current.point.x)),
      y: Math.max(-maxY, Math.min(maxY, dragStart.current.pan.y + point.y - dragStart.current.point.y)),
    });
  }

  function onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
    pointerPoints.current.delete(event.pointerId);
    pinchStart.current = null;
    dragStart.current = null;
    if (pointerPoints.current.size === 1 && zoom > 1) {
      const [point] = pointerPoints.current.values();
      dragStart.current = { point, pan };
    }
    if (pointerPoints.current.size === 0) setIsInteracting(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  }

  async function toggleFullscreen() {
    setFullscreenError("");
    try {
      if (document.fullscreenElement === viewerRef.current) await document.exitFullscreen();
      else await viewerRef.current?.requestFullscreen();
    } catch {
      setFullscreenError("Fullscreen is unavailable in this browser.");
    }
  }

  function selectProductImage(index: number) {
    const photo = productImages[index];
    if (!photo) return;
    setActivePhotoIndex(index);
    setActiveContentType("product");
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  function selectDrawingView(view: PscPoleDrawingView) {
    if (!drawingSrc) return;
    setActiveContentType("drawing");
    fitView(view);
  }

  function resetZoom() {
    if (activeContentType === "drawing" && completeView) {
      fitView(completeView);
      return;
    }
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  return (
    <>
      <div
        ref={viewerRef}
        className="grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(19rem,1fr)] fullscreen:min-h-screen fullscreen:bg-white fullscreen:p-4"
      >
        <section className="min-w-0 overflow-hidden rounded-2xl border border-[#E3D7C8] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3D7C8] px-3 py-3 sm:px-4">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#1A1614]">{activeTitle}</p>
              <p className="mt-1 text-xs text-[#6E635D]">
                {activeContentType === "drawing" && drawingSrc ? "Original drawing" : "Product image"}: {activeImageSize.width} × {activeImageSize.height} px
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-1">
              <button type="button" onClick={() => updateZoom(zoom / 1.25)} disabled={zoom <= 1} aria-label="Zoom out" className={controlClass}><Minus className="h-4 w-4" /></button>
              <span className="min-w-12 text-center text-xs font-semibold tabular-nums text-[#4A2D1A]">{Math.round(zoom * 100)}%</span>
              <button type="button" onClick={() => updateZoom(zoom * 1.25)} disabled={zoom >= 24} aria-label="Zoom in" className={controlClass}><Plus className="h-4 w-4" /></button>
              <button type="button" onClick={resetZoom} aria-label="Reset zoom" className={controlClass}><RotateCcw className="h-4 w-4" /></button>
              <button type="button" onClick={toggleFullscreen} aria-label={fullscreen ? "Exit fullscreen" : "View fullscreen"} className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#D96B4F] text-white hover:bg-[#C4573B]"><Expand className="h-4 w-4" /></button>
              {activeSource && <a href={activeSource} download={activeDownloadName} aria-label={activeContentType === "drawing" && drawingSrc ? "Download original drawing" : "Download selected product image"} className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-[#E3D7C8] px-2.5 text-xs font-bold text-[#4A2D1A] hover:bg-[#FAF7F2]"><Download className="h-4 w-4" /><span className="hidden sm:inline">Download</span></a>}
            </div>
          </div>

          <div
            ref={canvasRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            className={`relative w-full overflow-hidden bg-[#F5F5F2] transition-[height] duration-300 ease-out fullscreen:aspect-auto fullscreen:h-[calc(100vh-7rem)] ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
            style={{
              touchAction: "none",
              aspectRatio: `${activeImageSize.width} / ${activeImageSize.height}`,
              height: fullscreen || !canvasSize.width
                ? undefined
                : `${Math.min(canvasSize.width * activeImageSize.height / activeImageSize.width, 900)}px`,
              maxHeight: fullscreen ? undefined : maxCanvasHeight,
            }}
            aria-label={`Interactive ${activeContentType === "drawing" && drawingSrc ? "engineering drawing" : "product photograph"}. Drag to pan or use two fingers to zoom.`}
          >
            {activeSource ? (
              <Image
                key={activeSource}
                src={activeSource}
                alt={activeAlt}
                fill
                unoptimized={activeContentType === "drawing" && Boolean(drawingSrc)}
                sizes="(max-width: 1024px) 100vw, 58vw"
                draggable={false}
                onLoad={event => {
                  if (activeContentType !== "product") return;
                  const { naturalWidth, naturalHeight } = event.currentTarget;
                  setProductImageSizes(current => {
                    if (current[activeSource]?.width === naturalWidth && current[activeSource]?.height === naturalHeight) return current;
                    return { ...current, [activeSource]: { width: naturalWidth, height: naturalHeight } };
                  });
                }}
                className="select-none object-contain"
                style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "center", transition: isInteracting ? "none" : "transform 180ms ease-out" }}
              />
            ) : (
              <div className="flex h-full items-center justify-center px-6 text-center text-sm text-[#6E635D]">
                No product image is available.
              </div>
            )}
          </div>
        </section>

        <aside className="min-w-0 space-y-5">
          <section aria-labelledby="drawing-views-heading" className="rounded-2xl border border-[#E3D7C8] bg-[#FAF7F2] p-3 sm:p-4">
            <h3 id="drawing-views-heading" className="text-sm font-bold text-[#1A1614]">Drawing Views</h3>
            {drawingSrc ? (
              <>
                <p className="mt-1 text-xs leading-5 text-[#6E635D]">Select a region from the original sheet.</p>
                <div className="mt-3 grid grid-cols-2 gap-1.5">
                  {views.filter(view => view.id !== completeView?.id).map(view => (
                    <button key={view.id} type="button" aria-pressed={activeContentType === "drawing" && selectedView === view.id} onClick={() => selectDrawingView(view)} className={`min-h-9 rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition-colors ${activeContentType === "drawing" && selectedView === view.id ? "border-[#D96B4F] bg-[#FEF4F0] text-[#983B23]" : "border-[#E3D7C8] bg-white text-[#4A2D1A] hover:border-[#D96B4F]"}`}>
                    {view.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-1 text-xs leading-5 text-[#6E635D]">The original engineering drawing and its views are unavailable.</p>
            )}
          </section>

          <section aria-labelledby="actual-product-images-heading" className="rounded-2xl border border-[#E3D7C8] bg-white p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 id="actual-product-images-heading" className="text-sm font-bold text-[#1A1614]">Actual Product Images</h3>
              <span className="text-[11px] font-medium text-[#6E635D]">{productImages.length} photos</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {productImages.map((photo, index) => {
                const isActive = activeContentType === "product" && activePhotoIndex === index;
                return (
                  <figure key={photo.src} className={`min-w-0 overflow-hidden rounded-xl border bg-[#F6F3EE] transition-colors ${isActive ? "border-[#D96B4F] ring-2 ring-[#D96B4F]/25" : "border-[#E3D7C8]"}`}>
                    <button
                      type="button"
                      onClick={() => selectProductImage(index)}
                      aria-pressed={isActive}
                      aria-label={`Show in viewer: ${photo.caption}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#D96B4F]"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 1024px) 42vw, 20vw"
                        onLoad={event => {
                          const { naturalWidth, naturalHeight } = event.currentTarget;
                          setProductImageSizes(current => {
                            if (current[photo.src]?.width === naturalWidth && current[photo.src]?.height === naturalHeight) return current;
                            return { ...current, [photo.src]: { width: naturalWidth, height: naturalHeight } };
                          });
                        }}
                        className="object-contain p-1 transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-[#1A1614]/0 text-white opacity-0 transition group-hover:bg-[#1A1614]/25 group-hover:opacity-100">
                        <ZoomIn className="h-6 w-6 drop-shadow" />
                      </span>
                    </button>
                  </figure>
                );
              })}
            </div>
          </section>
        </aside>
      </div>
      {fullscreenError && <p role="alert" className="mt-3 rounded-xl border border-[#E3D7C8] bg-white px-4 py-3 text-sm text-[#983B23]">{fullscreenError}</p>}
    </>
  );
}
