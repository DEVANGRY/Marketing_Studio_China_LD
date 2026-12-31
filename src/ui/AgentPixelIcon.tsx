import React from 'react';
import type { AgentStop } from '../content/vi';

interface AgentPixelIconProps {
  agentId: AgentStop['id'];
  active?: boolean;
  size?: number;
}

/**
 * Custom 16x16 Pixel-Art SVG Agent avatars matching the project's Remotion r004 visual identity.
 * Uses crispEdges pixel geometry and subtle active glow without harsh flashing.
 */
export const AgentPixelIcon: React.FC<AgentPixelIconProps> = ({
  agentId,
  active = false,
  size = 32,
}) => {
  if (agentId === 'agent1') {
    // Agent 1 · ScanBot (Optical lens / evidence analyzer)
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={`agent-pixel-svg ${active ? 'agent-pixel-svg--active' : ''}`}
      >
        {/* Antenna */}
        <rect x="7" y="1" width="2" height="1" fill="#79f2ce" />
        <rect x="7" y="2" width="2" height="1" fill="#3b7f90" />
        {/* Head Frame */}
        <rect x="3" y="3" width="10" height="9" fill="#18384d" />
        <rect x="3" y="3" width="10" height="1" fill="#61e7ef" />
        <rect x="3" y="11" width="10" height="1" fill="#365e73" />
        <rect x="2" y="5" width="1" height="5" fill="#4f8fa3" />
        <rect x="13" y="5" width="1" height="5" fill="#4f8fa3" />
        {/* Optical Visor Screen */}
        <rect x="4" y="5" width="8" height="4" fill="#081422" />
        {/* Glowing Eyes / Scanner Lens */}
        <rect x="5" y="6" width="2" height="2" fill="#79f2ce" />
        <rect x="9" y="6" width="2" height="2" fill="#79f2ce" />
        <rect x="7" y="7" width="2" height="1" fill="#61e7ef" opacity="0.65" />
        {/* Mouth / Waveform */}
        <rect x="6" y="10" width="4" height="1" fill="#79f2ce" opacity="0.7" />
        {/* Base */}
        <rect x="5" y="13" width="6" height="2" fill="#234c63" />
        <rect x="6" y="13" width="4" height="1" fill="#61e7ef" opacity="0.5" />
      </svg>
    );
  }

  if (agentId === 'agent2') {
    // Agent 2 · ScriptBot (Vietnamese dialogue / script writer)
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={`agent-pixel-svg ${active ? 'agent-pixel-svg--active' : ''}`}
      >
        {/* Signal Spark */}
        <rect x="12" y="1" width="2" height="2" fill="#ffc373" />
        {/* Script Bubble / Head */}
        <rect x="2" y="3" width="11" height="8" fill="#18384d" />
        <rect x="2" y="3" width="11" height="1" fill="#98bcff" />
        <rect x="2" y="10" width="11" height="1" fill="#365e73" />
        {/* Bubble Tail */}
        <rect x="4" y="11" width="3" height="1" fill="#18384d" />
        <rect x="4" y="12" width="2" height="1" fill="#61e7ef" />
        {/* Script Lines inside */}
        <rect x="4" y="5" width="7" height="1" fill="#79f2ce" />
        <rect x="4" y="7" width="5" height="1" fill="#e8f5ff" />
        <rect x="10" y="7" width="1" height="1" fill="#ffc373" className="agent-pixel-cursor" />
        <rect x="4" y="9" width="4" height="1" fill="#61e7ef" opacity="0.7" />
        {/* Base Accent */}
        <rect x="8" y="13" width="5" height="1" fill="#365e73" />
      </svg>
    );
  }

  // Agent 3 · MotionBot (9:16 vertical motion producer)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={`agent-pixel-svg ${active ? 'agent-pixel-svg--active' : ''}`}
    >
      {/* 9:16 Vertical Frame */}
      <rect x="4" y="1" width="8" height="14" fill="#18384d" />
      <rect x="4" y="1" width="8" height="1" fill="#79f2ce" />
      <rect x="4" y="14" width="8" height="1" fill="#365e73" />
      <rect x="5" y="2" width="6" height="11" fill="#081422" />
      {/* Film Sprockets */}
      <rect x="2" y="3" width="1" height="2" fill="#ffc373" />
      <rect x="2" y="7" width="1" height="2" fill="#61e7ef" />
      <rect x="2" y="11" width="1" height="2" fill="#79f2ce" />
      <rect x="13" y="3" width="1" height="2" fill="#ffc373" />
      <rect x="13" y="7" width="1" height="2" fill="#61e7ef" />
      <rect x="13" y="11" width="1" height="2" fill="#79f2ce" />
      {/* Play Icon inside 9:16 Frame */}
      <rect x="7" y="5" width="1" height="5" fill="#ffc373" />
      <rect x="8" y="6" width="1" height="3" fill="#ffc373" />
      <rect x="9" y="7" width="1" height="1" fill="#ffc373" />
      {/* Timeline bar */}
      <rect x="6" y="11" width="4" height="1" fill="#79f2ce" />
    </svg>
  );
};
