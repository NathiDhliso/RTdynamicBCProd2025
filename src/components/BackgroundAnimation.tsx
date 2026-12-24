import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/** How visible the animation is, from 0 (invisible) to 1 (solid). Change this to make it stronger or fainter. */
const OPACITY = 0.26;

/** Keeps the movement calm on short pages: at least this much scrolling per second of video. */
const MIN_PIXELS_PER_SECOND = 300;

const POSTER = '/background-animation-light-poster.webp';

const prefersLessData = () => {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return connection?.saveData === true;
};

/** The bar graph and magnifying glass behind the page. It moves as the visitor scrolls. */
const BackgroundAnimation: React.FC = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const showVideo = !prefersReducedMotion && !prefersLessData();

  // Move through the video in step with the scroll, easing towards the target
  useEffect(() => {
    const video = videoRef.current;
    if (!showVideo || !video) return;
    let frame = 0;

    const step = () => {
      frame = 0;
      if (!video.duration) return;
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      const pixelsPerSecond = Math.max(MIN_PIXELS_PER_SECOND, scrollRange / video.duration);
      const target = Math.min(window.scrollY / pixelsPerSecond, video.duration - 0.05);
      const gap = target - video.currentTime;
      if (Math.abs(gap) < 0.03) return;
      if (!video.seeking) video.currentTime += gap * 0.2;
      frame = requestAnimationFrame(step);
    };

    const follow = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    // iPhones only draw a paused video after it has played once
    const wake = () => {
      video
        .play()
        .then(() => video.pause())
        .catch(() => undefined)
        .finally(follow);
    };

    if (video.readyState >= 1) wake();
    video.addEventListener('loadedmetadata', wake);
    window.addEventListener('scroll', follow, { passive: true });
    return () => {
      video.removeEventListener('loadedmetadata', wake);
      window.removeEventListener('scroll', follow);
      cancelAnimationFrame(frame);
    };
  }, [showVideo]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ opacity: OPACITY }}
    >
      {showVideo ? (
        <video
          ref={videoRef}
          className="background-animation"
          src="/background-animation-light.mp4"
          poster={POSTER}
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
        />
      ) : (
        <img className="background-animation" src={POSTER} alt="" />
      )}
    </div>
  );
};

export default BackgroundAnimation;
