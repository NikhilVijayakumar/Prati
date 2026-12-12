import React, { memo, useEffect, useMemo, useRef } from 'react';
import cytoscape from 'cytoscape';
import { Box, Chip, Stack, useTheme } from '@mui/material';

export interface GraphNode { id: string; kind: string; label: string; state?: string }
export interface GraphEdge { from: string; to: string; rel: string }

export interface GraphExplorerProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  /** `layers` puts dependencies in rows (breadth-first); `force` spreads related things together. */
  layout?: 'layers' | 'force';
  selectedId?: string;
  onSelect?: (node: GraphNode) => void;
  /** Double-click or Enter on a node: go one level down. */
  onDrill?: (node: GraphNode) => void;
  height?: number | string;
  /** States that read as a problem or as finished; everything else is neutral. */
  stateColors?: Record<string, string>;
  t?: (key: string) => string;
}

const SHAPES: Record<string, string> = { task: 'round-rectangle', output: 'barrel', story: 'round-tag', epic: 'diamond', milestone: 'star', employee: 'ellipse', division: 'hexagon', step: 'round-rectangle', workflow: 'round-octagon', template: 'cut-rectangle' };

export const GraphExplorer = memo(({ nodes, edges, layout = 'layers', selectedId, onSelect, onDrill, height = 480, stateColors, t = (k) => k }: GraphExplorerProps): React.ReactElement => {
  const theme = useTheme();
  const host = useRef<HTMLDivElement>(null);
  const cy = useRef<cytoscape.Core | null>(null);
  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const colors = useMemo((): Record<string, string> => ({ done: theme.palette.success.main, approved: theme.palette.success.main, blocked: theme.palette.error.main, missing: theme.palette.error.main,
    waiting_on_human: theme.palette.warning.main, doing: theme.palette.info.main, ...stateColors }), [theme, stateColors]);
  const kinds = useMemo(() => [...new Set(nodes.map((n) => n.kind))], [nodes]);
  const handlers = useRef({ onSelect, onDrill });
  handlers.current = { onSelect, onDrill };

  useEffect(() => {
    if (!host.current) return undefined;
    const ids = new Set(nodes.map((n) => n.id));
    const c = cytoscape({
      container: host.current,
      elements: [
        ...nodes.map((n) => ({ data: { id: n.id, label: n.label.length > 36 ? `${n.label.slice(0, 35)}…` : n.label, kind: n.kind, color: colors[n.state ?? ''] ?? theme.palette.text.secondary } })),
        ...edges.filter((e) => ids.has(e.from) && ids.has(e.to)).map((e, i) => ({ data: { id: `e${i}`, source: e.to, target: e.from, rel: e.rel } })), // an arrow runs from what is needed to what needs it
      ],
      style: [
        { selector: 'node', style: { label: 'data(label)', 'font-size': 11, color: theme.palette.text.primary, 'text-valign': 'bottom', 'text-margin-y': 4, 'text-wrap': 'ellipsis', 'text-max-width': '110px', 'background-color': theme.palette.background.paper, 'border-width': 2, 'border-color': 'data(color)', width: 26, height: 26 } },
        ...Object.entries(SHAPES).map(([kind, shape]) => ({ selector: `node[kind = "${kind}"]`, style: { shape } as cytoscape.Css.Node })),
        { selector: 'node:selected', style: { 'border-width': 4, 'border-color': theme.palette.primary.main } },
        { selector: 'edge', style: { width: 1.2, 'line-color': theme.palette.divider, 'target-arrow-color': theme.palette.text.disabled, 'target-arrow-shape': 'triangle', 'curve-style': 'bezier', 'arrow-scale': 0.8 } },
      ],
      layout: layout === 'force' ? { name: 'cose', animate: false } : { name: 'breadthfirst', directed: true, spacingFactor: 1.5, avoidOverlap: true, padding: 24, animate: false },
      wheelSensitivity: 0.3,
    });
    c.on('tap', 'node', (ev) => { const n = byId.get(ev.target.id()); if (n) handlers.current.onSelect?.(n); });
    c.on('dbltap', 'node', (ev) => { const n = byId.get(ev.target.id()); if (n) handlers.current.onDrill?.(n); });
    cy.current = c;
    return () => { c.destroy(); cy.current = null; };
  }, [nodes, edges, layout, colors, theme, byId]);

  useEffect(() => {
    cy.current?.elements().unselect();
    if (selectedId) cy.current?.getElementById(selectedId).select();
  }, [selectedId, nodes]);

  return (
    <Box>
      <Box ref={host} role="img" aria-label={`${t('graph.label')}: ${nodes.length} ${t('graph.nodes')}, ${edges.length} ${t('graph.links')}`} sx={{ height, border: `1px solid ${theme.palette.divider}`, borderRadius: 1 }} />
      <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap' }}>
        {kinds.map((k) => <Chip key={k} size="small" variant="outlined" label={k} />)}
      </Stack>
    </Box>
  );
});
GraphExplorer.displayName = 'GraphExplorer';
