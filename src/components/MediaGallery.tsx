import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import OptimizedImage from './OptimizedImage';
import { getGitHubAssetUrl } from '../lib/githubAssets';
import { cn } from '@/lib/utils';

interface MediaGalleryProps {
  images: string[];
  alt?: string;
}

export default function MediaGallery({ images, alt = "Media gallery item" }: MediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const activeVideoRef = useRef<HTMLVideoElement>(null);
  const swipeStartX = useRef<number | null>(null);
  const activeMedia = images[activeIndex] || images[0] || "";
  const activeIsVideo = /\.(mp4|webm|mov)(?:$|\?)/i.test(activeMedia);

  useEffect(() => {
    if (activeIndex >= images.length) setActiveIndex(0);
  }, [activeIndex, images.length]);

  useEffect(() => {
    const video = activeVideoRef.current;
    if (!video || !activeIsVideo || isLightboxOpen) return;

    video.muted = true;
    video.loop = true;
    video.playsInline = true;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          if (video.currentTime > 0 && video.ended) video.currentTime = 0;
          const playback = video.play();
          if (playback) playback.catch(() => {});
        } else {
          video.pause();
          video.currentTime = 0;
        }
      });
    }, { threshold: [0, 0.25, 0.6, 1] });

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
      video.currentTime = 0;
    };
  }, [activeIndex, activeIsVideo, isLightboxOpen]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsLightboxOpen(false);
      if (event.key === "ArrowRight" && images.length > 1) setActiveIndex((current) => (current + 1) % images.length);
      if (event.key === "ArrowLeft" && images.length > 1) setActiveIndex((current) => (current - 1 + images.length) % images.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isLightboxOpen, images.length]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const beginSwipe = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    swipeStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const finishSwipe = (event: React.PointerEvent<HTMLElement>) => {
    if (swipeStartX.current === null) return;
    const distance = event.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(distance) < 42 || images.length < 2) return;
    setActiveIndex((current) => (current + (distance < 0 ? 1 : -1) + images.length) % images.length);
  };

  if (!images || images.length === 0) {
    return <div className="media-gallery-empty">No media available</div>;
  }

  return (
    <div className="media-gallery">
      {/* Main Viewer */}
      <div className="media-gallery-viewer" onPointerDown={beginSwipe} onPointerUp={finishSwipe} onPointerCancel={() => { swipeStartX.current = null; }} onKeyDown={(event) => { if (event.key === "ArrowRight") handleNext(); if (event.key === "ArrowLeft") handlePrev(); }} tabIndex={images.length > 1 ? 0 : undefined} role={images.length > 1 ? "group" : undefined} aria-label={images.length > 1 ? `Swipe gallery for ${alt}` : undefined} style={{ touchAction: "pan-y pinch-zoom" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="media-gallery-active"
          >
            {activeIsVideo ? (
              <video
                key={activeMedia}
                src={getGitHubAssetUrl(activeMedia)}
                ref={activeVideoRef}
                muted
                playsInline
                loop
                preload="metadata"
                controlsList="nodownload noplaybackrate noremoteplayback"
                disablePictureInPicture
                disableRemotePlayback
                onContextMenu={(event) => event.preventDefault()}
                className="h-full w-full bg-black object-contain"
                aria-label={`${alt} video ${activeIndex + 1}`}
              />
            ) : (
              <OptimizedImage
                src={activeMedia}
                alt={`${alt} ${activeIndex + 1}`}
                priority
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Overlay Controls */}
        
        
        {!activeIsVideo && (
          <div className="media-gallery-controls">
            <button
              onClick={() => setIsLightboxOpen(true)}
              className="media-gallery-control"
              title="Expand View"
            >
              <Maximize2 size={18} />
            </button>
          </div>
        )}

        {images.length > 1 && (
          <div className="media-gallery-swipe-cue" aria-live="polite">
            <span>Swipe to explore</span>
            <span className="media-gallery-counter">{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(images.length).padStart(2, "0")}</span>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="media-gallery-thumbnails">
          {images.map((img, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "media-gallery-thumb", activeIndex === idx ? "is-active" : ""
              )}
              aria-label={`Show media ${idx + 1} of ${images.length}`}
              aria-pressed={activeIndex === idx}
            >
              {/\.(mp4|webm|mov)(?:$|\?)/i.test(img) ? (
                <video src={getGitHubAssetUrl(img)} muted playsInline preload="none" controlsList="nodownload noplaybackrate noremoteplayback" disablePictureInPicture disableRemotePlayback onContextMenu={(event) => event.preventDefault()} className="h-full w-full object-cover" aria-hidden="true" />
              ) : (
                <OptimizedImage src={img} alt={`${alt} thumb ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              )}
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal (Simulated simple version) */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="media-gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${alt} full-screen media viewer`}
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="media-gallery-close"
              aria-label="Close full-screen viewer"
            >
              <X size={40} />
            </button>

            <div className="media-gallery-lightbox-stage" onPointerDown={beginSwipe} onPointerUp={finishSwipe} onPointerCancel={() => { swipeStartX.current = null; }} style={{ touchAction: "pan-y pinch-zoom" }}>
              {activeIsVideo ? (
                <video
                  key={activeMedia}
                  src={getGitHubAssetUrl(activeMedia)}
                  autoPlay
                  muted
                  playsInline
                  loop
                  controlsList="nodownload noplaybackrate noremoteplayback"
                  disablePictureInPicture
                  disableRemotePlayback
                  onContextMenu={(event) => event.preventDefault()}
                  className="max-w-full max-h-full object-contain"
                  aria-label={`${alt} video`}
                />
              ) : (
                <motion.img
                  key={activeIndex}
                  src={getGitHubAssetUrl(activeMedia)}
                  alt={`${alt} full`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              )}

              {images.length > 1 && <div className="media-gallery-lightbox-counter">{String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")} · Swipe to explore</div>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { X } from 'lucide-react';
