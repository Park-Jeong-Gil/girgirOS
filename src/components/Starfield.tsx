import { useEffect, useRef } from "react";

interface StarfieldProps {
  // 별 개수. 생략하면 화면 넓이에 맞춰 정한다. (모니터 미리보기처럼 작은 화면은 직접 지정)
  count?: number;
}

interface Star {
  x: number;
  y: number;
  z: number;
}

const randomStar = (): Star => ({
  x: (Math.random() - 0.5) * 2,
  y: (Math.random() - 0.5) * 2,
  z: Math.random(),
});

// 화면 가운데에서 별이 날아오는 화면 보호기. 부모 크기에 맞춰 canvas 를 채운다.
function Starfield({ count }: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = reduceMotion ? 0.0015 : 0.006;
    let stars: Star[] = [];
    let frame = 0;

    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      const total =
        count ?? Math.min(Math.max(Math.round((canvas.width * canvas.height) / 3500), 80), 900);
      stars = Array.from({ length: total }, randomStar);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const draw = () => {
      const { width, height } = canvas;
      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.max(width, height) / 2;

      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);

      stars.forEach((star) => {
        star.z -= speed;
        if (star.z <= 0.01) Object.assign(star, randomStar(), { z: 1 });

        const px = cx + (star.x / star.z) * scale * 0.5;
        const py = cy + (star.y / star.z) * scale * 0.5;
        if (px < 0 || px >= width || py < 0 || py >= height) {
          Object.assign(star, randomStar(), { z: 1 });
          return;
        }

        // 가까울수록 크고 밝게. 픽셀 느낌을 위해 정수 좌표의 사각형으로 그린다.
        const size = 1 + Math.floor((1 - star.z) * 3.5);
        const shade = Math.round(150 + (1 - star.z) * 105);
        ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
        ctx.fillRect(Math.round(px), Math.round(py), size, size);
      });

      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [count]);

  return <canvas className="starfield" ref={canvasRef} aria-hidden="true" />;
}

export default Starfield;
