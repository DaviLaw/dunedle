import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface PixelatedPortraitCanvasProps {
  imageSrc: string;
  resolution: number;
  attempts: number;
  revealed: boolean;
}

const CANVAS_BUFFER_SIZE = 512;

export function PixelatedPortraitCanvas({
  imageSrc,
  resolution,
  attempts,
  revealed,
}: PixelatedPortraitCanvasProps) {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);
  const [imageReady, setImageReady] = useState(false);

  // Load portrait in memory without rendering any spoiler <img> tag in the DOM
  useEffect(() => {
    let cancelled = false;
    setImageReady(false);

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (cancelled) return;
      loadedImageRef.current = img;
      setImageReady(true);
    };
    img.onerror = () => {
      if (cancelled) return;
      loadedImageRef.current = null;
      setImageReady(false);
    };
    img.src = imageSrc;

    return () => {
      cancelled = true;
    };
  }, [imageSrc]);

  // Draw crisp pixelated blocks (or full sharp portrait when solved)
  useEffect(() => {
    const canvas = canvasRef.current;
    const img = loadedImageRef.current;
    if (!canvas || !img || !imageReady) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const naturalW = img.naturalWidth;
    const naturalH = img.naturalHeight;
    if (!naturalW || !naturalH) return;

    // Square center-top crop matching portrait framing
    const cropSize = Math.min(naturalW, naturalH);
    const sx = Math.floor((naturalW - cropSize) / 2);
    const maxSy = naturalH - cropSize;
    const sy = maxSy > 0 ? Math.min(maxSy, Math.floor(cropSize * 0.05)) : 0;

    ctx.clearRect(0, 0, CANVAS_BUFFER_SIZE, CANVAS_BUFFER_SIZE);

    if (revealed) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        img,
        sx,
        sy,
        cropSize,
        cropSize,
        0,
        0,
        CANVAS_BUFFER_SIZE,
        CANVAS_BUFFER_SIZE
      );
      return;
    }

    // Step 1: downscale into N × N offscreen canvas for clean block color averaging
    const n = Math.max(2, Math.floor(resolution));
    const offscreen = document.createElement('canvas');
    offscreen.width = n;
    offscreen.height = n;
    const offCtx = offscreen.getContext('2d');
    if (!offCtx) return;

    offCtx.imageSmoothingEnabled = true;
    offCtx.imageSmoothingQuality = 'medium';
    offCtx.drawImage(img, sx, sy, cropSize, cropSize, 0, 0, n, n);

    // Step 2: upscale to main canvas with smoothing disabled for razor-sharp pixels
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      offscreen,
      0,
      0,
      n,
      n,
      0,
      0,
      CANVAS_BUFFER_SIZE,
      CANVAS_BUFFER_SIZE
    );
  }, [imageReady, resolution, revealed]);

  return (
    <section
      aria-label="Daily pixelated portrait"
      className="mx-auto flex flex-col items-center"
    >
      {/* Monolithic brutalist stone/sand frame */}
      <div
        onContextMenu={(event) => event.preventDefault()}
        className={`relative rounded-[2px] border bg-[#0E0C0A]/90 p-1.5 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.92)] backdrop-blur-sm transition-colors duration-300 select-none ${
          revealed
            ? 'border-emerald-400/55 shadow-[0_0_28px_-8px_rgba(16,185,129,0.45)]'
            : 'border-[#C8A97E]/30'
        }`}
      >
        <div className="relative h-56 w-56 overflow-hidden rounded-[1px] bg-[#14110E] sm:h-64 sm:w-64">
          <canvas
            ref={canvasRef}
            width={CANVAS_BUFFER_SIZE}
            height={CANVAS_BUFFER_SIZE}
            aria-label="Pixelated character portrait"
            style={{
              imageRendering: revealed ? 'auto' : 'pixelated',
            }}
            className="pointer-events-none h-full w-full select-none"
          />

          {!imageReady ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 animate-pulse bg-[#181410]"
            />
          ) : null}
        </div>
      </div>

      {/* Monospace telemetry bar directly beneath the frame (hidden once solved) */}
      {!revealed ? (
        <div className="mt-2.5 flex w-[238px] items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[#C8A97E]/70 uppercase sm:w-[270px]">
          <span>
            {t.portraitResolutionLabel}{' '}
            <span className="font-semibold tabular-nums text-stone-200">
              {resolution}×{resolution}
            </span>
          </span>
          <span>
            {t.portraitAttemptsLabel}{' '}
            <span className="font-semibold tabular-nums text-stone-200">
              {attempts}
            </span>
          </span>
        </div>
      ) : null}
    </section>
  );
}
