import React from 'react';
import type { DiagramId } from '../types';

interface HasseDiagramProps {
  id: DiagramId;
}

export const HasseDiagram: React.FC<HasseDiagramProps> = ({ id }) => {
  const strokeColor = 'currentColor';

  if (id === 'hasse-iv') {
    // Nodes: a, b -> c -> d, e -> f -> g, h; B = {c, d, e}
    return (
      <figure className="my-2 w-full max-w-md flex flex-col sm:flex-row items-center justify-between gap-6 px-6 py-4 border border-[var(--divider)] bg-[var(--bg-elevated)]">
        <svg
          viewBox="0 0 200 220"
          className="w-44 h-48 text-[var(--ink-primary)]"
          role="img"
          aria-label="Hasse diagram with elements a, b, c, d, e, f, g, h"
        >
          {/* Edges */}
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round">
            <line x1="60" y1="192" x2="100" y2="152" />
            <line x1="140" y1="192" x2="100" y2="152" />
            <line x1="100" y1="152" x2="55" y2="110" />
            <line x1="100" y1="152" x2="145" y2="110" />
            <line x1="55" y1="110" x2="100" y2="68" />
            <line x1="145" y1="110" x2="100" y2="68" />
            <line x1="100" y1="68" x2="60" y2="26" />
            <line x1="100" y1="68" x2="140" y2="26" />
          </g>
          {/* Nodes */}
          {[
            { x: 60, y: 192, label: 'a', dx: -16, dy: 4 },
            { x: 140, y: 192, label: 'b', dx: 12, dy: 4 },
            { x: 100, y: 152, label: 'c', dx: 14, dy: 4, highlight: true },
            { x: 55, y: 110, label: 'd', dx: -16, dy: 4, highlight: true },
            { x: 145, y: 110, label: 'e', dx: 12, dy: 4, highlight: true },
            { x: 100, y: 68, label: 'f', dx: 14, dy: 4 },
            { x: 60, y: 26, label: 'g', dx: -16, dy: 4 },
            { x: 140, y: 26, label: 'h', dx: 12, dy: 4 },
          ].map((n) => (
            <g key={n.label}>
              <circle
                cx={n.x}
                cy={n.y}
                r={4.5}
                fill={n.highlight ? 'var(--oxblood)' : 'currentColor'}
                stroke={strokeColor}
                strokeWidth="1.2"
              />
              <text
                x={n.x + n.dx}
                y={n.y + n.dy}
                fontSize="13"
                fontStyle="italic"
                fill="currentColor"
                fontFamily="serif"
              >
                {n.label}
              </text>
            </g>
          ))}
        </svg>
        <div className="border-t sm:border-t-0 sm:border-l border-[var(--divider)] pt-3 sm:pt-0 sm:pl-6">
          <div className="font-mono-meta uppercase tracking-wider text-[10px] text-[var(--ink-muted)] mb-1">Subset</div>
          <div className="font-serif-display italic text-lg text-[var(--ink-primary)]">B = {'{c, d, e}'}</div>
        </div>
      </figure>
    );
  }

  if (id === 'hasse-max') {
    // Nodes: A, C -> B; B -> D, F; E -> F; D, F -> G
    return (
      <figure className="my-4 inline-flex items-center px-5 py-4 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] rounded">
        <svg
          viewBox="0 0 240 200"
          className="w-52 h-44 text-[var(--ink-primary)]"
          role="img"
          aria-label="Hasse diagram with elements A, B, C, D, E, F, G"
        >
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round">
            <line x1="40" y1="168" x2="78" y2="122" />
            <line x1="112" y1="168" x2="78" y2="122" />
            <line x1="78" y1="122" x2="78" y2="64" />
            <line x1="78" y1="122" x2="200" y2="64" />
            <line x1="200" y1="168" x2="200" y2="64" />
            <line x1="78" y1="64" x2="140" y2="26" />
            <line x1="200" y1="64" x2="140" y2="26" />
          </g>
          {[
            { x: 40, y: 168, label: 'A', dx: -4, dy: 18 },
            { x: 112, y: 168, label: 'C', dx: -4, dy: 18 },
            { x: 200, y: 168, label: 'E', dx: -4, dy: 18 },
            { x: 78, y: 122, label: 'B', dx: -18, dy: 4 },
            { x: 78, y: 64, label: 'D', dx: -18, dy: 4 },
            { x: 200, y: 64, label: 'F', dx: 12, dy: 4 },
            { x: 140, y: 26, label: 'G', dx: -4, dy: -11 },
          ].map((n) => (
            <g key={n.label}>
              <circle cx={n.x} cy={n.y} r={4.5} fill="currentColor" />
              <text
                x={n.x + n.dx}
                y={n.y + n.dy}
                fontSize="13"
                fontStyle="italic"
                fill="currentColor"
                fontFamily="serif"
              >
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      </figure>
    );
  }

  if (id === 'hasse-i') {
    // 1 -> 2 -> {3, 4} -> 5; B = {2, 3, 4}
    return (
      <figure className="my-2 w-full max-w-md flex flex-col sm:flex-row items-center justify-between gap-6 px-6 py-4 border border-[var(--divider)] bg-[var(--bg-elevated)]">
        <svg
          viewBox="0 0 180 210"
          className="w-40 h-44 text-[var(--ink-primary)]"
          role="img"
          aria-label="Hasse diagram with elements 1, 2, 3, 4, 5"
        >
          <g stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round">
            <line x1="90" y1="184" x2="90" y2="132" />
            <line x1="90" y1="132" x2="45" y2="82" />
            <line x1="90" y1="132" x2="135" y2="82" />
            <line x1="45" y1="82" x2="90" y2="30" />
            <line x1="135" y1="82" x2="90" y2="30" />
          </g>
          {[
            { x: 90, y: 184, label: '1', dx: -16, dy: 5 },
            { x: 90, y: 132, label: '2', dx: -16, dy: 4 },
            { x: 45, y: 82, label: '3', dx: -16, dy: 4 },
            { x: 135, y: 82, label: '4', dx: 11, dy: 4 },
            { x: 90, y: 30, label: '5', dx: -14, dy: -8 },
          ].map((n) => (
            <g key={n.label}>
              <circle cx={n.x} cy={n.y} r={4.5} fill="currentColor" />
              <text x={n.x + n.dx} y={n.y + n.dy} fontSize="13" fill="currentColor" fontFamily="serif">
                {n.label}
              </text>
            </g>
          ))}
        </svg>
        <div className="font-mono text-xs text-[var(--ink-secondary)] border-t sm:border-t-0 sm:border-l border-[var(--border-hairline)] pt-3 sm:pt-0 sm:pl-5">
          <div className="uppercase tracking-wider text-[10px] text-[var(--ink-muted)] mb-1">Subset</div>
          <div className="text-sm font-medium text-[var(--ink-primary)]">B = {'{2, 3, 4}'}</div>
        </div>
      </figure>
    );
  }

  if (id === 'hasse-chain') {
    // Vertical chain: 1 - 2 - 3 - 4
    return (
      <figure className="my-4 inline-flex items-center px-6 py-4 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] rounded">
        <svg
          viewBox="0 0 110 210"
          className="w-24 h-44 text-[var(--ink-primary)]"
          role="img"
          aria-label="Hasse diagram of a 4-element linear chain 1, 2, 3, 4"
        >
          <line x1="60" y1="24" x2="60" y2="186" stroke={strokeColor} strokeWidth="2" />
          {[
            { y: 24, label: '1' },
            { y: 78, label: '2' },
            { y: 132, label: '3' },
            { y: 186, label: '4' },
          ].map((n) => (
            <g key={n.label}>
              <circle cx={60} cy={n.y} r={5} fill="currentColor" />
              <text x={36} y={n.y + 4} fontSize="13" fontWeight="600" fill="currentColor" fontFamily="serif">
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      </figure>
    );
  }

  // hasse-nonlattice: 1, 2 at bottom -> 3 -> 4 -> 5
  return (
    <figure className="my-4 inline-flex items-center px-5 py-4 border border-[var(--border-hairline)] bg-[var(--bg-elevated)] rounded">
      <svg
        viewBox="0 0 180 210"
        className="w-40 h-44 text-[var(--ink-primary)]"
        role="img"
        aria-label="Hasse diagram with elements 1 and 2 at bottom connected to 3, 4, 5"
      >
        <g stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round">
          <line x1="38" y1="176" x2="90" y2="138" />
          <line x1="142" y1="176" x2="90" y2="138" />
          <line x1="90" y1="138" x2="90" y2="86" />
          <line x1="90" y1="86" x2="90" y2="30" />
        </g>
        {[
          { x: 38, y: 176, label: '1', dx: -16, dy: 5 },
          { x: 142, y: 176, label: '2', dx: 12, dy: 5 },
          { x: 90, y: 138, label: '3', dx: -16, dy: 14 },
          { x: 90, y: 86, label: '4', dx: -16, dy: 4 },
          { x: 90, y: 30, label: '5', dx: -16, dy: 4 },
        ].map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r={5} fill="currentColor" />
            <text x={n.x + n.dx} y={n.y + n.dy} fontSize="13" fontWeight="600" fill="currentColor" fontFamily="serif">
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
};
