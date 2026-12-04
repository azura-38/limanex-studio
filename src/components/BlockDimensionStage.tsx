import { useState } from 'react';
import { Badge } from '@astryxdesign/core/Badge';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';

interface LayerInfo {
  id: 'base' | 'tower' | 'key';
  label: string;
  spec: string;
}

const LAYERS: LayerInfo[] = [
  {
    id: 'base',
    label: 'Anchor plinth',
    spec: 'Static mass · 0.00 ms drift',
  },
  {
    id: 'tower',
    label: 'Limestone prism',
    spec: 'Snap grid · 30° isometric axis',
  },
  {
    id: 'key',
    label: 'Cobalt keystone',
    spec: 'Tactile placement · 60 fps target',
  },
];

export function BlockDimensionStage() {
  const [selected, setSelected] = useState<'base' | 'tower' | 'key'>('key');
  const activeLayer = LAYERS.find((l) => l.id === selected) ?? LAYERS[2];

  return (
    <div className="iso-stage" aria-label="Block Dimension interactive isometric study">
      <VStack gap={3}>
        <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
          <Text type="label" weight="semibold">
            {activeLayer.label}
          </Text>
          <Badge variant="info" label={activeLayer.spec} />
        </HStack>

        <svg
          viewBox="0 0 360 250"
          fill="none"
          role="img"
          aria-label="Interactive isometric study of interlocking matte slate, stone, and cobalt architectural blocks"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        >
          {/* Drafting Grid */}
          <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="1">
            <line x1="24" y1="208" x2="336" y2="208" />
            <line x1="180" y1="22" x2="180" y2="230" strokeDasharray="3 4" />
            <line x1="56" y1="146" x2="304" y2="146" strokeDasharray="3 4" />
          </g>

          {/* Ground Contact Shadow */}
          <polygon points="180,210 272,164 180,118 88,164" fill="#000000" fillOpacity="0.34" />

          {/* Base Plinth */}
          <g
            className="iso-layer"
            data-active={selected === 'base' ? 'true' : 'false'}
            onClick={() => setSelected('base')}
            role="button"
            tabIndex={0}
            aria-label="Select Anchor plinth block"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected('base');
              }
            }}
          >
            <polygon points="180,104 256,142 180,180 104,142" fill="#323846" stroke="#68738A" strokeWidth="1.25" strokeLinejoin="round" />
            <polygon points="104,142 180,180 180,210 104,172" fill="#232833" stroke="#68738A" strokeWidth="1.25" strokeLinejoin="round" />
            <polygon points="180,180 256,142 256,172 180,210" fill="#181C24" stroke="#68738A" strokeWidth="1.25" strokeLinejoin="round" />
          </g>

          {/* Limestone Prism Tower */}
          <g
            className="iso-layer"
            data-active={selected === 'tower' ? 'true' : 'false'}
            onClick={() => setSelected('tower')}
            role="button"
            tabIndex={0}
            aria-label="Select Limestone prism block"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected('tower');
              }
            }}
          >
            <polygon points="146,60 194,84 146,108 98,84" fill="#F2EFE7" stroke="#111317" strokeWidth="1.25" strokeLinejoin="round" />
            <polygon points="98,84 146,108 146,146 98,122" fill="#D5D0C5" stroke="#111317" strokeWidth="1.25" strokeLinejoin="round" />
            <polygon points="146,108 194,84 194,122 146,146" fill="#A9A396" stroke="#111317" strokeWidth="1.25" strokeLinejoin="round" />
          </g>

          {/* Cobalt Keystone Block */}
          <g
            className="iso-layer"
            data-active={selected === 'key' ? 'true' : 'false'}
            onClick={() => setSelected('key')}
            role="button"
            tabIndex={0}
            aria-label="Select Cobalt keystone block"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected('key');
              }
            }}
          >
            <polygon points="206,76 248,97 206,118 164,97" fill="#7DA8FF" stroke="#111317" strokeWidth="1.25" strokeLinejoin="round" />
            <polygon points="164,97 206,118 206,152 164,131" fill="#3D71EA" stroke="#111317" strokeWidth="1.25" strokeLinejoin="round" />
            <polygon points="206,118 248,97 248,131 206,152" fill="#2146AD" stroke="#111317" strokeWidth="1.25" strokeLinejoin="round" />
          </g>
        </svg>

        <HStack gap={2} wrap="wrap">
          {LAYERS.map((layer) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setSelected(layer.id)}
              className="studio-pressable"
              style={{
                padding: '6px 12px',
                borderRadius: 'var(--radius-element)',
                border: `1px solid ${selected === layer.id ? 'var(--color-accent)' : 'var(--color-border)'}`,
                backgroundColor:
                  selected === layer.id
                    ? 'color-mix(in srgb, var(--color-accent-muted) 50%, transparent)'
                    : 'transparent',
                color: 'var(--color-text-primary)',
                fontSize: '0.8125rem',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              {layer.label}
            </button>
          ))}
        </HStack>
      </VStack>
    </div>
  );
}
