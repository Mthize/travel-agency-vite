import { RefObject, useCallback, useEffect, useRef, useState } from 'react';

export function useCanvasVideo(canvasRef: RefObject<HTMLCanvasElement | null>, frameCount = 900) {
  const savedImages = useRef<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    let loadCounter = 0;
    savedImages.current = [];
    setLoadedCount(0);

    for (let i = 1; i <= frameCount; i += 1) {
      const image = new Image();
      image.src = `/hero-frames/ezgif-frame-${i.toString().padStart(3, '0')}.png`;
      image.onload = () => {
        loadCounter += 1;
        setLoadedCount(loadCounter);
      };
      savedImages.current[i - 1] = image;
    }
  }, [frameCount]);

  const drawFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const contextOptions = {
        alpha: false,
        colorSpace: 'display-p3',
      } as CanvasRenderingContext2DSettings;
      const ctx = canvas.getContext('2d', contextOptions);

      if (!ctx) {
        return;
      }

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      const width = rect.width;
      const height = rect.height;
      const imgIndex = Math.min(frameCount - 1, Math.max(0, Math.round(index)));
      const img = savedImages.current[imgIndex];

      if (!img || !img.complete || img.naturalWidth === 0) return;

      const ratio = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const newW = img.naturalWidth * ratio;
      const newH = img.naturalHeight * ratio;
      const x = (width - newW) / 2;
      const y = (height - newH) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, x, y, newW, newH);
    },
    [canvasRef, frameCount],
  );

  return {
    progress: (loadedCount / frameCount) * 100,
    isLoading: loadedCount < frameCount,
    drawFrame,
  };
}
