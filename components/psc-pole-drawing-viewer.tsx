"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Expand, Minus, Plus, RotateCcw } from "lucide-react";

const drawingSrc = "/CLAMSHELL%208M%20200KGS%20PSC%20POLE%20DRAWING.jpg.jpeg";
const sourceWidth = 2319;
const sourceHeight = 3405;

const views = [
  { id: "elevation", label: "Elevation", region: { x: 35, y: 120, width: 995, height: 3220 } },
  { id: "side", label: "Side View", region: { x: 575, y: 120, width: 500, height: 3220 } },
  { id: "top", label: "Plan at Top", region: { x: 1110, y: 180, width: 750, height: 500 } },
  { id: "aa", label: "Plan at A-A", region: { x: 1060, y: 720, width: 800, height: 560 } },
  { id: "bottom", label: "Plan at Bottom", region: { x: 1000, y: 1300, width: 930, height: 580 } },
  { id: "complete", label: "Complete Drawing", region: { x: 0, y: 0, width: sourceWidth, height: sourceHeight } },
] as const;

type DrawingView = (typeof views)[number];
type Point = { x: number; y: number };
const controlClass = "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E3D7C8] text-[#4A2D1A] transition-colors hover:bg-[#FAF7F2] disabled:cursor-not-allowed disabled:opacity-40";

function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function getViewTransform(view: DrawingView, size: { width: number; height: number }) {
  if (view.id === "complete" || !size.width || !size.height) return { zoom: 1, pan: { x: 0, y: 0 } };
  const imageRatio = sourceWidth / sourceHeight;
  const imageWidth = Math.min(size.width, size.height * imageRatio);
  const imageHeight = imageWidth / imageRatio;
  const regionWidth = view.region.width / sourceWidth;
  const regionHeight = view.region.height / sourceHeight;
  const zoom = Math.min(
    (size.width * 0.88) / (imageWidth * regionWidth),
    (size.height * 0.88) / (imageHeight * regionHeight),
    24,
  );
  const centerX = (view.region.x + view.region.width / 2) / sourceWidth;
  const centerY = (view.region.y + view.region.height / 2) / sourceHeight;
  return {
    zoom,
    pan: {
      x: (0.5 - centerX) * imageWidth * zoom,
      y: (0.5 - centerY) * imageHeight * zoom,
    },
  };
}

export function PscPoleDrawingViewer() {
  const viewerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const pointerPoints = useRef(new Map<number, Point>());
  const dragStart = useRef<{ point: Point; pan: Point } | null>(null);
  const pinchStart = useRef<{ distance: number; zoom: number } | null>(null);
  const selectedViewRef = useRef<string>("complete");
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const [selectedView, setSelectedView] = useState<string>("complete");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<Point>({ x: 0, y: 0 });
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState("");
  const [isInteracting, setIsInteracting] = useState(false);

  const fitView = useCallback((view: DrawingView, size = canvasSize) => {
    selectedViewRef.current = view.id;
    setSelectedView(view.id);
    const transform = getViewTransform(view, size);
    setZoom(transform.zoom);
    setPan(transform.pan);
  }, [canvasSize]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(([entry]) => {
      const size = { width: entry.contentRect.width, height: entry.contentRect.height };
      setCanvasSize(size);
      const view = views.find(item => item.id === selectedViewRef.current);
      if (view) {
        const transform = getViewTransform(view, size);
        setZoom(transform.zoom);
        setPan(transform.pan);
      }
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => setFullscreen(document.fullscreenElement === viewerRef.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  function updateZoom(next: number) {
    const bounded = Math.max(1, Math.min(24, next));
    setZoom(bounded);
    if (bounded === 1) {
      selectedViewRef.current = "complete";
      setSelectedView("complete");
      setPan({ x: 0, y: 0 });
    }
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
    const imageRatio = sourceWidth / sourceHeight;
    const imageWidth = Math.min(canvasSize.width, canvasSize.height * imageRatio);
    const imageHeight = imageWidth / imageRatio;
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

  return (
    <div ref={viewerRef} className="overflow-hidden rounded-3xl border border-[#E3D7C8] bg-white shadow-sm fullscreen:rounded-none">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3D7C8] px-4 py-3 sm:px-5">
        <div>
          <p className="text-sm font-bold text-[#1A1614]">Original 8 m / 200 kg reinforcement drawing</p>
          <p className="mt-1 text-xs text-[#6E635D]">Source sheet: {sourceWidth} × {sourceHeight} px</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={() => updateZoom(zoom / 1.25)} disabled={zoom <= 1} aria-label="Zoom out" className={controlClass}><Minus className="h-4 w-4" /></button>
          <span className="min-w-14 text-center text-xs font-semibold tabular-nums text-[#4A2D1A]">{Math.round(zoom * 100)}%</span>
          <button type="button" onClick={() => updateZoom(zoom * 1.25)} disabled={zoom >= 24} aria-label="Zoom in" className={controlClass}><Plus className="h-4 w-4" /></button>
          <button type="button" onClick={() => fitView(views[5])} aria-label="Reset zoom" className={controlClass}><RotateCcw className="h-4 w-4" /></button>
          <button type="button" onClick={toggleFullscreen} aria-label={fullscreen ? "Exit fullscreen" : "View fullscreen"} className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#D96B4F] text-white hover:bg-[#C4573B]"><Expand className="h-4 w-4" /></button>
          <a href={drawingSrc} download="clamshell-8m-200kg-psc-pole-original-drawing.jpg.jpeg" className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#E3D7C8] px-3 text-xs font-bold text-[#4A2D1A] hover:bg-[#FAF7F2]"><Download className="h-4 w-4" /><span className="hidden sm:inline">Download original</span></a>
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(15rem,1fr)]">
        <div
          ref={canvasRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className={`relative aspect-[4/3] min-h-[28rem] overflow-hidden bg-[#F5F5F2] sm:min-h-[34rem] lg:min-h-[42rem] fullscreen:aspect-auto fullscreen:h-[calc(100vh-5rem)] ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
          style={{ touchAction: "none" }}
          aria-label="Interactive original engineering drawing. Drag to pan or use two fingers to zoom."
        >
          <Image
            src={drawingSrc}
            alt="Original reinforcement details and technical guarantee particulars for the 8 metre, 200 kilogram working load PSC pole."
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 75vw"
            draggable={false}
            className="select-none object-contain"
            style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "center", transition: isInteracting ? "none" : "transform 180ms ease-out" }}
          />
        </div>
        <aside className="border-t border-[#E3D7C8] bg-[#FAF7F2] p-4 sm:p-5 lg:border-l lg:border-t-0">
          <h3 className="text-sm font-bold text-[#1A1614]">Drawing views</h3>
          <p className="mt-1 text-xs leading-5 text-[#6E635D]">Select a region from the original sheet. Drag to pan or pinch to zoom.</p>
          <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
            {views.map(view => (
              <button key={view.id} type="button" aria-pressed={selectedView === view.id} onClick={() => fitView(view)} className={`min-h-11 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${selectedView === view.id ? "border-[#D96B4F] bg-[#FEF4F0] text-[#983B23]" : "border-[#E3D7C8] bg-white text-[#4A2D1A] hover:border-[#D96B4F]"}`}>
                {view.label}
              </button>
            ))}
          </div>
          <p className="mt-5 rounded-xl border border-[#E3D7C8] bg-white p-3 text-xs leading-5 text-[#6E635D]">The source drawing is shown without redrawing, retouching or substituting its technical values.</p>
        </aside>
      </div>
      {fullscreenError && <p role="alert" className="border-t border-[#E3D7C8] px-4 py-3 text-sm text-[#983B23]">{fullscreenError}</p>}
    </div>
  );
}
