import { useEffect, useRef } from 'react';

export const useGameLoop = (callback, delay) => {
  const savedCallback = useRef();
  const savedDelay = useRef(delay);
  const animationFrameId = useRef();
  const lastTime = useRef(0);

  // Remember the latest callback
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Remember the latest delay
  useEffect(() => {
    savedDelay.current = delay;
  }, [delay]);

  useEffect(() => {
    if (delay === null) {
        if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
        return;
    }

    const tick = (time) => {
      if (time - lastTime.current >= savedDelay.current) {
         if (savedCallback.current) savedCallback.current();
         lastTime.current = time;
      }
      animationFrameId.current = requestAnimationFrame(tick);
    };

    animationFrameId.current = requestAnimationFrame(tick);

    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [delay]);
};
