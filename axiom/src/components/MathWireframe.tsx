import React, { useMemo } from 'react';

interface MathWireframeProps {
  tiltX?: number;
  tiltY?: number;
}

/**
 * Parametrically generated 3D wireframe torus projected to 2D SVG paths.
 * Uses thin engraved ivory and copper lines. Remains sculptural even without motion.
 */
export const MathWireframe: React.FC<MathWireframeProps> = ({
  tiltX = 0,
  tiltY = 0,
}) => {
  const { meridians, parallels } = useMemo(() => {
    const R = 64;
    const r = 26;
    const uSteps = 22;
    const vSteps = 14;

    const pitch = 0.62 + tiltY * 0.14;
    const yaw = 0.45 + tiltX * 0.18;

    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);

    const project = (u: number, v: number): [number, number] => {
      const x0 = (R + r * Math.cos(v)) * Math.cos(u);
      const y0 = (R + r * Math.cos(v)) * Math.sin(u);
      const z0 = r * Math.sin(v);

      // Rotate around Y (yaw)
      const x1 = x0 * cosY - z0 * sinY;
      const z1 = x0 * sinY + z0 * cosY;
      // Rotate around X (pitch)
      const y2 = y0 * cosP - z1 * sinP;
      const z2 = y0 * sinP + z1 * cosP;

      const perspective = 320 / (320 - z2 * 0.45);
      return [120 + x1 * perspective, 105 + y2 * perspective];
    };

    const mPaths: string[] = [];
    for (let i = 0; i < uSteps; i++) {
      const u = (i / uSteps) * Math.PI * 2;
      let d = '';
      for (let j = 0; j <= vSteps; j++) {
        const v = (j / vSteps) * Math.PI * 2;
        const [px, py] = project(u, v);
        d += `${j === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)} `;
      }
      mPaths.push(d);
    }

    const pPaths: string[] = [];
    for (let j = 0; j < vSteps; j++) {
      const v = (j / vSteps) * Math.PI * 2;
      let d = '';
      for (let i = 0; i <= uSteps * 2; i++) {
        const u = (i / (uSteps * 2)) * Math.PI * 2;
        const [px, py] = project(u, v);
        d += `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)} `;
      }
      pPaths.push(d);
    }

    return { meridians: mPaths, parallels: pPaths };
  }, [tiltX, tiltY]);

  return (
    <svg
      viewBox="0 0 240 210"
      className="w-full max-w-[240px] h-auto select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Parallels in subtle engraved ivory */}
      <g fill="none" stroke="#F4F1E8" strokeWidth="0.7" opacity="0.45">
        {parallels.map((d, idx) => (
          <path key={`p-${idx}`} d={d} />
        ))}
      </g>

      {/* Meridians in warm copper / ivory */}
      <g fill="none" stroke="#E8B89A" strokeWidth="0.8" opacity="0.65">
        {meridians.map((d, idx) => (
          <path key={`m-${idx}`} d={d} />
        ))}
      </g>
    </svg>
  );
};
