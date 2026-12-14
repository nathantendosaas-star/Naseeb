import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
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
  const reduceMotion = useReducedMotion();
  const activeVideoRef = useRef<HTMLVideoElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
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
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    lightboxCloseRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsLightboxOpen(false);
      }
      if (event.key === "ArrowRight" && images.length > 1) setActiveIndex((current) => (current + 1) % images.length);
      if (event.key === "ArrowLeft" && images.length > 1) setActiveIndex((current) => (current - 1 + images.length) % images.length);
      if (event.key === "Tab") {
        event.preventDefault();
        lightboxCloseRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isLightboxOpen, images.length]);

  const moveImage = (direction: number) => {
    if (images.length < 2) return;
    setActiveIndex((current) => (current + direction + images.length) % images.length);
  };

  const beginSwipe = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    swipeStartX.current = event.clientX;
  };

  const finishSwipe = (event: PointerEvent<HTMLElement>) => {
    if (swipeStartX.current === null) return;
    const distance = event.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(distance) < 42 || images.length < 2) return;
    moveImage(distance < 0 ? 1 : -1);
  };

  const clearSwipe = () => { swipeStartX.current = null; };

  if (!images || images.length === 0) {
    return <div className="media-gallery-empty">No media available</div>;
  }

  return (
    <div className="media-gallery">
      <div
        className="media-gallery-viewer"
        onPointerDown={beginSwipe}
        onPointerUp={finishSwipe}
        onPointerCancel={clearSwipe}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") moveImage(1);
          if (event.key === "ArrowLeft") moveImage(-1);
        }}
        tabIndex={images.length > 1 ? 0 : undefined}
        role={images.length > 1 ? "group" : undefined}
        aria-roledescription={images.length > 1 ? "carousel" : undefined}
        aria-label={images.length > 1 ? `Swipe gallery for ${alt}` : undefined}
        style={{ touchAction: "pan-y pinch-zoom" }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={reduceMotion ? false : { opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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


        {images.length > 1 && (
          <>
            <button type="button" className="media-gallery-nav media-gallery-prev" onClick={() => moveImage(-1)} aria-label="Previous image">
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <button type="button" className="media-gallery-nav media-gallery-next" onClick={() => moveImage(1)} aria-label="Next image">
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          </>
        )}

        {!activeIsVideo && (
          <div className="media-gallery-controls">
            <button type="button" onClick={() => setIsLightboxOpen(true)} className="media-gallery-control" title="Expand View" aria-label="Expand image gallery">
              <Maximize2 size={18} />
            </button>
          </div>
        )}

        {images.length > 1 && (
          <div className="media-gallery-swipe-cue" aria-live="polite">
            <span>Explore gallery</span>
            <span className="media-gallery-counter">{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(images.length).padStart(2, "0")}</span>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="media-gallery-thumbnails">
          {images.map((img, idx) => (
            <button
              type="button"
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={cn("media-gallery-thumb", activeIndex === idx ? "is-active" : "")}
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

      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }}
            className="media-gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${alt} full-screen media viewer`}
          >
            <button ref={lightboxCloseRef} type="button" onClick={() => setIsLightboxOpen(false)} className="media-gallery-close" aria-label="Close full-screen viewer">
              <X size={40} />
            </button>

            <div
              className="media-gallery-lightbox-stage"
              onPointerDown={beginSwipe}
              onPointerUp={finishSwipe}
              onPointerCancel={clearSwipe}
              style={{ touchAction: "pan-y pinch-zoom" }}
            >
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
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }}
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              )}
              {images.length > 1 && (
                <>
                  <button type="button" className="media-gallery-nav media-gallery-lightbox-nav media-gallery-lightbox-prev" onClick={() => moveImage(-1)} aria-label="Previous image">
                    <ChevronLeft size={28} aria-hidden="true" />
                  </button>
                  <button type="button" className="media-gallery-nav media-gallery-lightbox-nav media-gallery-lightbox-next" onClick={() => moveImage(1)} aria-label="Next image">
                    <ChevronRight size={28} aria-hidden="true" />
                  </button>
                </>
              )}
              {images.length > 1 && (
                <div className="media-gallery-lightbox-counter" aria-live="polite" aria-atomic="true">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")} · Explore gallery
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
