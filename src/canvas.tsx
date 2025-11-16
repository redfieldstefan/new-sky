import { useEffect, useRef } from 'react';

export const getRandom = () => {
  const r = Math.floor(Math.random() * 100);
  const g = Math.floor(Math.random() * 100);
  const b = Math.floor(Math.random() * 156) + 100;

  return { r, g, b };
};

export const setStars = (ctx: CanvasRenderingContext2D, background: ImageData, stars: any[]) => {

  ctx.putImageData(background, 0, 0);

  stars.forEach(({ x, y }) => {
    ctx.fillStyle = Math.random() < .5 ? 'white' : 'yellow';
    const size = Math.random() * 2;
    ctx.fillRect(x, y, size, size);
  });
};

const generateStars = ({ height, width }: { height: number, width: number }) => {
  const stars = []
  const count = height * width / 100;
  for (let i = 0; i < count; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;

    stars.push({ x, y });
  }

  return stars;
}


const generateBackground = ({ height, width, ctx }: { height: number, width: number, ctx: CanvasRenderingContext2D }) => {
  const imageData = ctx.createImageData(width, height);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    let { r, g, b } = getRandom();
    data[i] = r;     // Red
    data[i + 1] = g; // Green
    data[i + 2] = b; // Blue
    data[i + 3] = 255; // Alpha (fully opaque)
  }

  return imageData;
}


const Canvas = ({ id, width = 500, height = 500 }: { id: string, width?: number, height?: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return;
    }

    const background = generateBackground({ height, width, ctx });
    const stars = generateStars({ height, width });

    setStars(ctx, background, stars);

    const intervalId = setInterval(() => {
      setStars(ctx, background, stars);
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(intervalId);

  }, []);

  return (
    <div>
      <canvas ref={canvasRef} id={id} width={width} height={height}></canvas>
    </div>
  );
}

export default Canvas;