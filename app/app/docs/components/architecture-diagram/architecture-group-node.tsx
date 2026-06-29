'use client';

import type { Node, NodeProps } from '@xyflow/react';
import Image from 'next/image';
import { memo } from 'react';

import { HIGHLIGHT_COLORS, type HighlightColor } from './architecture-node';

export type ArchitectureGroupNodeData = {
  label: string;
  width: number;
  height: number;
  highlighted?: boolean;
  highlightColor?: HighlightColor;
  logo?: string;
};

export type ArchitectureGroupNodeType = Node<ArchitectureGroupNodeData, 'architectureGroup'>;

export const ArchitectureGroupNode = memo(({ data }: NodeProps<ArchitectureGroupNodeType>) => {
  const { label, width, height, highlighted, highlightColor, logo } = data;

  const color = highlighted && highlightColor ? HIGHLIGHT_COLORS[highlightColor] : undefined;
  const highlightStyle = color
    ? {
        borderColor: `color-mix(in srgb, ${color} 50%, transparent)`,
        backgroundColor: `color-mix(in srgb, ${color} 10%, transparent)`,
      }
    : undefined;

  return (
    <div
      className={`relative ${
        highlighted ? 'rounded-lg border bg-muted/30' : 'rounded-lg border bg-muted/30 border-border/50'
      }`}
      style={{ width, height, ...highlightStyle }}
    >
      {/* Label sits at the top by default; groups with a logo (Archestra.AI) show their brand header at the bottom. */}
      <div
        className={`absolute left-0 px-3 py-1.5 text-[10px] text-muted-foreground font-medium flex items-center gap-1.5 ${
          logo ? 'bottom-0' : 'top-0'
        }`}
      >
        {logo && (
          <span className="relative inline-block h-3.5 w-3.5 shrink-0 overflow-hidden rounded-[3px]">
            <Image src={logo} alt="" fill sizes="14px" className="object-contain" />
          </span>
        )}
        {label}
      </div>
    </div>
  );
});

ArchitectureGroupNode.displayName = 'ArchitectureGroupNode';
