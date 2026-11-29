"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useScroll, useTransform } from "framer-motion";
import { flagship } from "@/data/catalog";
import HeroTextOverlays from "./HeroTextOverlays";

interface HeroBottleScrollProps {
  onEnquiryOpen: () => void;
}

export default function HeroBottleScroll({ onEnquiryOpen }: HeroBottleScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Preloaded frame storage via ref so frames are immediately drawable without waiting for re-renders
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isFirstFrameLoaded, setIsFirstFrameLoaded] = useState(false);
  const [isAllLoaded, setIsAllLoaded] = useState(false);

  // High-res razor-sharp start and end images
  const firstLookRef = useRef<HTMLImageElement | null>(null);
  const finalLookRef = useRef<HTMLImageElement | null>(null);

  // Smooth lerp scrubbing state
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(
    scrollYProgress,
    [0, 1],
    [0, flagship.totalFrames - 1]
  );

  // Draw frame to canvas with High-DPI / Retina clarity, clean desktop scaling & continuous frame fallback
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // High-DPI / Retina Canvas Resolution calculation
    const dpr = Math.min(
      typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1,
      2
    );
    const rect = canvas.getBoundingClientRect();

    if (rect.width === 0 || rect.height === 0) return;

    const expectedW = Math.round(rect.width * dpr);
    const expectedH = Math.round(rect.height * dpr);

    // Set internal bitmap buffer dimensions to high-DPI
    if (canvas.width !== expectedW || canvas.height !== expectedH) {
      canvas.width = expectedW;
      canvas.height = expectedH;
    }

    // Reset transform and scale by DPR so coordinates use exact CSS pixels
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // High quality bicubic image smoothing for native clarity
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // Clean background fill with exact canvas bounds
    ctx.fillStyle = "#F5F2EB";
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Normalized scroll progress across the sequence (0.0 to 1.0)
    const progress = Math.min(
      Math.max(index / (flagship.totalFrames - 1), 0),
      1
    );

    // Target frame index
    const frameIdx = Math.min(
      Math.max(Math.round(index), 0),
      flagship.totalFrames - 1
    );

    // Pick target image frame with continuous fallback to nearest already-loaded frame
    let img: HTMLImageElement | null = imagesRef.current[frameIdx] || null;

    if (!img || !img.complete || img.naturalWidth === 0) {
      // Search outwards (both directions) for the nearest loaded frame
      for (let offset = 1; offset < flagship.totalFrames; offset++) {
        const prev = imagesRef.current[frameIdx - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imagesRef.current[frameIdx + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }

    // If still not available, fall back to high-res start or end image
    if (!img || !img.complete || img.naturalWidth === 0) {
      if (progress >= 0.8 && finalLookRef.current && finalLookRef.current.complete) {
        img = finalLookRef.current;
      } else if (firstLookRef.current && firstLookRef.current.complete) {
        img = firstLookRef.current;
      } else if (finalLookRef.current && finalLookRef.current.complete) {
        img = finalLookRef.current;
      } else if (imagesRef.current[0] && imagesRef.current[0]?.complete) {
        img = imagesRef.current[0];
      }
    }

    const imgAspect = 16 / 9;
    let drawW: number;
    let drawH: number;
    let drawX: number;
    let drawY: number;

    if (rect.width < 1024) {
      // ── Mobile Stage (< 1024px) ──
      // Upper portion from y = 64px (below fixed navbar) down to 52% of viewport height
      const topOffset = 64;
      const stageH = Math.max(rect.height * 0.52 - topOffset, 200);
      drawH = stageH;
      drawW = drawH * imgAspect;
      drawY = topOffset;

      // Horizontally center on the right-side subject (bottle + coconut at ~54% of frame width)
      drawX = rect.width * 0.5 - drawW * 0.54;
    } else {
      // ── Desktop Stage (>= 1024px) ──
      // Clean contain scale (~86% of viewport height) anchored to the right side of the screen
      const targetHeightRatio = 0.86;
      drawH = rect.height * targetHeightRatio;
      drawW = drawH * imgAspect;
      drawY = (rect.height - drawH) / 2 + 24;
      drawX = rect.width * 0.65 - drawW / 2;
    }

    // ── Crisp Crossfade Logic to Eliminate Double-Bottle Ghosting ──
    let showFirstLook = false;
    let firstLookAlpha = 0;
    let showFinalLook = false;
    let finalLookAlpha = 0;
    let showJpg = true;
    let jpgAlpha = 1.0;

    if (progress <= 0.04) {
      showFirstLook = true;
      if (progress <= 0.01) {
        firstLookAlpha = 1.0;
        showJpg = false;
        jpgAlpha = 0;
      } else {
        const t = (progress - 0.01) / 0.03;
        firstLookAlpha = 1 - t;
        jpgAlpha = t;
      }
    } else if (progress >= 0.95) {
      showFinalLook = true;
      if (progress >= 0.985) {
        // At >= 0.985, ONLY final_look.webp is drawn. Underlying JPG is disabled to eliminate ghosting
        finalLookAlpha = 1.0;
        showJpg = false;
        jpgAlpha = 0;
      } else {
        // Crisp, tight crossfade between 0.95 and 0.985
        const t = (progress - 0.95) / 0.035;
        finalLookAlpha = t;
        jpgAlpha = 1 - t;
      }
    }

    // Safety: Ensure fallback is always visible if high-res images are not ready
    const firstLookReady =
      firstLookRef.current &&
      firstLookRef.current.complete &&
      firstLookRef.current.naturalWidth > 0;
    const finalLookReady =
      finalLookRef.current &&
      finalLookRef.current.complete &&
      finalLookRef.current.naturalWidth > 0;

    if (showFirstLook && !firstLookReady) {
      showFirstLook = false;
      showJpg = true;
      jpgAlpha = 1.0;
    }
    if (showFinalLook && !finalLookReady) {
      showFinalLook = false;
      showJpg = true;
      jpgAlpha = 1.0;
    }

    // 1. Draw base JPG sequence frame
    if (showJpg && img && img.complete && img.naturalWidth > 0) {
      if (jpgAlpha < 1.0) {
        ctx.save();
        ctx.globalAlpha = jpgAlpha;
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        ctx.restore();
      } else {
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
      }
    }

    // 2. Draw razor-sharp first_look.webp
    if (showFirstLook && firstLookReady) {
      const firstLookImg = firstLookRef.current!;
      if (firstLookAlpha < 1.0) {
        ctx.save();
        ctx.globalAlpha = firstLookAlpha;
        ctx.drawImage(firstLookImg, drawX, drawY, drawW, drawH);
        ctx.restore();
      } else {
        ctx.drawImage(firstLookImg, drawX, drawY, drawW, drawH);
      }
    }

    // 3. Draw razor-sharp final_look.webp (single crisp bottle, zero ghosting)
    if (showFinalLook && finalLookReady) {
      const finalLookImg = finalLookRef.current!;
      if (finalLookAlpha < 1.0) {
        ctx.save();
        ctx.globalAlpha = finalLookAlpha;
        ctx.drawImage(finalLookImg, drawX, drawY, drawW, drawH);
        ctx.restore();
      } else {
        ctx.drawImage(finalLookImg, drawX, drawY, drawW, drawH);
      }
    }
  }, []);

  // Preload frames and high-res start/end images
  useEffect(() => {
    const total = flagship.totalFrames;
    const loadedList: (HTMLImageElement | null)[] = new Array(total).fill(null);
    imagesRef.current = loadedList;
    let loadedCount = 0;

    // 1. Preload high-res first look for crystal clear initial hero
    const firstLook = new Image();
    firstLook.src = "/images/first_look.webp";
    firstLook.onload = () => {
      firstLookRef.current = firstLook;
      setIsFirstFrameLoaded(true);
      drawFrame(targetFrameRef.current);
    };

    // 2. Preload high-res final look for razor-sharp resting state
    const finalLook = new Image();
    finalLook.src = "/images/final_look.webp";
    finalLook.onload = () => {
      finalLookRef.current = finalLook;
      drawFrame(targetFrameRef.current);
    };

    // 3. Load first frame of the JPG sequence
    const firstImg = new Image();
    firstImg.src = `${flagship.folderPath}/1.jpg`;
    firstImg.onload = () => {
      loadedList[0] = firstImg;
      imagesRef.current[0] = firstImg;
      loadedCount++;
      setIsFirstFrameLoaded(true);
      drawFrame(targetFrameRef.current);
    };
    firstImg.onerror = () => {
      loadedCount++;
    };

    // 4. Preload remaining JPG frames
    for (let i = 2; i <= total; i++) {
      const img = new Image();
      img.src = `${flagship.folderPath}/${i}.jpg`;
      const idx = i - 1;
      img.onload = () => {
        loadedList[idx] = img;
        imagesRef.current[idx] = img;
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / total) * 100));
        if (loadedCount === total) {
          setIsAllLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / total) * 100));
        if (loadedCount === total) {
          setIsAllLoaded(true);
        }
      };
    }
  }, [drawFrame]);

  // Initial draw when first frame is loaded
  useEffect(() => {
    if (isFirstFrameLoaded) {
      drawFrame(0);
    }
  }, [isFirstFrameLoaded, drawFrame]);

  // Handle window resize with High-DPI recalculation
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          canvas.width = Math.round(rect.width * dpr);
          canvas.height = Math.round(rect.height * dpr);
        }
      }
      drawFrame(currentFrameRef.current);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  // Smooth 60fps lerp scrubbing animation loop
  useEffect(() => {
    const unsubscribe = frameIndex.on("change", (v) => {
      targetFrameRef.current = v;
    });

    const render = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.005) {
        currentFrameRef.current += diff * 0.12;
        drawFrame(currentFrameRef.current);
      } else if (Math.abs(diff) > 0) {
        currentFrameRef.current = targetFrameRef.current;
        drawFrame(currentFrameRef.current);
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      unsubscribe();
      cancelAnimationFrame(rafRef.current);
    };
  }, [frameIndex, drawFrame]);

  return (
    <div ref={containerRef} className="h-[280vh] relative w-full inset-0 bg-[#F5F2EB]">
      <div className="sticky top-0 h-[100dvh] w-full inset-0 overflow-x-clip bg-[#F5F2EB]">
        {/* Full-bleed High-DPI HTML5 Canvas for cinematic sequence */}
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
            isFirstFrameLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ display: "block" }}
        />

        {/* Desktop: Soft horizontal gradient overlay on left 45% so canvas edge melts into typography */}
        <div
          className="absolute inset-y-0 left-0 w-full pointer-events-none z-[6] hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, #F5F2EB 0%, #F5F2EB 38%, rgba(245,242,235,0) 58%)",
          }}
        />

        {/* Mobile: Smooth vertical fade at the bottom of the top stage (dissolves into solid #F5F2EB reading zone) */}
        <div
          className="absolute inset-0 pointer-events-none z-[6] lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(245,242,235,0) 42%, #F5F2EB 54%, #F5F2EB 100%)",
          }}
        />

        {/* Subtle top & bottom edge blend */}
        <div
          className="absolute inset-x-0 top-0 h-20 pointer-events-none z-[6]"
          style={{
            background:
              "linear-gradient(180deg, #F5F2EB 0%, rgba(245,242,235,0) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none z-[6]"
          style={{
            background:
              "linear-gradient(0deg, #F5F2EB 0%, rgba(245,242,235,0) 100%)",
          }}
        />

        {/* Loading indicator pill */}
        {!isAllLoaded && (
          <div className="absolute top-20 right-4 lg:right-6 z-30 flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-leaf-green/15 text-[11px] text-forest-green font-medium shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-golden-oil animate-pulse" />
            <span>{loadProgress}%</span>
          </div>
        )}

        {/* Synchronized cinematic text overlays */}
        <HeroTextOverlays
          scrollYProgress={scrollYProgress}
          onEnquiryOpen={onEnquiryOpen}
        />
      </div>
    </div>
  );
}
