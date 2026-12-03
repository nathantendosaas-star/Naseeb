import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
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
  const activeMedia = images[activeIndex];
  const activeIsVideo = /\.(mp4|webm|mov)(?:$|\?)/i.test(activeMedia);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (!images || images.length === 0) {
    return <div className="media-gallery-empty">No media available</div>;
  }

  return (
    <div className="media-gallery">
      {/* Main Viewer */}
      <div className="media-gallery-viewer">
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
                controls
                playsInline
                preload="metadata"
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
        
        
        <div className="media-gallery-controls">
          <button 
            onClick={() => setIsLightboxOpen(true)}
            className="media-gallery-control"
            title="Expand View"
          >
            <Maximize2 size={18} />
          </button>
        </div>

        {images.length > 1 && (
          <>
            <button 
              onClick={handlePrev}
              className="media-gallery-control media-gallery-prev"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={handleNext}
              className="media-gallery-control media-gallery-next"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}
        
        {/* Progress Bar */}
        <div className="media-gallery-progress">
          <motion.div 
            className="h-full bg-white"
            initial={{ width: 0 }}
            animate={{ width: `${((activeIndex + 1) / images.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="media-gallery-thumbnails">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "media-gallery-thumb", activeIndex === idx ? "is-active" : ""
              )}
            >
              {/\.(mp4|webm|mov)(?:$|\?)/i.test(img) ? (
                <video src={getGitHubAssetUrl(img)} muted playsInline preload="metadata" className="h-full w-full object-cover" aria-hidden="true" />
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
          >
            <button 
              onClick={() => setIsLightboxOpen(false)}
              className="media-gallery-close"
            >
              <X size={40} />
            </button>

            <div className="media-gallery-lightbox-stage">
              {activeIsVideo ? (
                <video key={activeMedia} src={getGitHubAssetUrl(activeMedia)} controls autoPlay playsInline className="max-w-full max-h-full object-contain" aria-label={`${alt} video`} />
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

              <button 
                onClick={handlePrev}
                className="media-gallery-lightbox-control media-gallery-lightbox-prev"
              >
                <ChevronLeft size={60} />
              </button>
              <button 
                onClick={handleNext}
                className="media-gallery-lightbox-control media-gallery-lightbox-next"
              >
                <ChevronRight size={60} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { X } from 'lucide-react';
