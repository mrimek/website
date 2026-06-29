'use client';

import {
  Controls,
  type Edge,
  type Node,
  ReactFlow,
  ReactFlowProvider,
  useNodesState,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { ArchitectureGroupNode, type ArchitectureGroupNodeData } from './architecture-group-node';
import {
  ArchitectureNode,
  type ArchitectureNodeData,
  HIGHLIGHT_COLORS,
  type HighlightColor,
} from './architecture-node';

type ArchitectureTabType = 'proxy' | 'mcp' | 'a2a' | 'chat';

const TABS: { key: ArchitectureTabType; label: string; color: HighlightColor }[] = [
  { key: 'proxy', label: 'LLM Gateway', color: 'chart-1' },
  { key: 'mcp', label: 'MCP Gateway', color: 'chart-2' },
  { key: 'a2a', label: 'A2A Gateway', color: 'chart-3' },
  { key: 'chat', label: 'Chat', color: 'chart-4' },
];

const nodeTypes = {
  architecture: ArchitectureNode,
  architectureGroup: ArchitectureGroupNode,
};

// Define base positions (40px gap between groups)
// Agents: 0-160, Archestra: 200-500, Kubernetes: 540-690, Remote/LLM: 730+
const AGENTS_GROUP_X = 0;
const ARCHESTRA_GROUP_X = 200;
const KUBERNETES_GROUP_X = 645;
const REMOTE_GROUP_X = 645;
const LLM_GROUP_X = 645;

function ArchitectureDiagramInner({ activeTab }: { activeTab: ArchitectureTabType }) {
  const { fitView } = useReactFlow();
  const containerRef = useRef<HTMLDivElement>(null);

  // Re-fit view when container resizes
  const handleResize = useCallback(() => {
    fitView({ padding: 0.1, minZoom: 0.01, maxZoom: 2, duration: 200 });
  }, [fitView]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => resizeObserver.disconnect();
  }, [handleResize]);

  const computedNodes: Node<ArchitectureNodeData | ArchitectureGroupNodeData>[] = useMemo(() => {
    const isProxy = activeTab === 'proxy';
    const isMcp = activeTab === 'mcp';
    const isA2a = activeTab === 'a2a';
    const isChat = activeTab === 'chat';
    // chart-1: blue (LLM), chart-2: green (MCP), chart-3: amber (A2A), chart-4: violet (Chat)
    const highlightColor: HighlightColor = isProxy ? 'chart-1' : isMcp ? 'chart-2' : isA2a ? 'chart-3' : 'chart-4';

    return [
      // ── Archestra.AI container (renders behind its contents) ──
      {
        id: 'archestra-group',
        type: 'architectureGroup',
        position: { x: ARCHESTRA_GROUP_X, y: -270 },
        data: {
          label: 'Archestra.AI',
          width: 415,
          height: 470,
          logo: '/logo.png',
          highlighted: isProxy || isMcp || isA2a,
          highlightColor,
        },
        draggable: false,
        selectable: false,
      },

      // Platform capabilities — no edges; sit in a band along the top
      {
        id: 'filesystem',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 15, y: -250 },
        data: { label: 'Filesystem', highlighted: isChat, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'rag',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 138, y: -250 },
        data: { label: 'RAG', highlighted: isChat, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'sandbox-runtime',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 261, y: -250 },
        data: { label: 'Sandbox Runtime\nbash · coding', highlighted: isChat, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'skills',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 15, y: -210 },
        data: { label: 'Skills', highlighted: isChat, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'projects',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 138, y: -210 },
        data: { label: 'Projects', highlighted: isChat, highlightColor },
        draggable: false,
        selectable: false,
      },

      // ── A2A lane (top): clients → A2A Gateway → internal agents → observability/coding ──
      {
        id: 'a2a-gateway',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 15, y: -120 },
        data: { label: 'A2A Gateway', highlighted: isA2a, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'chat-agent',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 155, y: -158 },
        data: { label: 'Chat', highlighted: isA2a || isChat, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'ai-sre-agent',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 155, y: -118 },
        data: { label: 'AI SRE', highlighted: isA2a, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'accountant-agent',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 155, y: -78 },
        data: { label: 'AI Accountant', highlighted: isA2a, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'observability-agent',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 295, y: -140 },
        data: { label: 'Observability', highlighted: isA2a, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'coding-agent',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 295, y: -95 },
        data: { label: 'Coding', highlighted: isA2a, highlightColor },
        draggable: false,
        selectable: false,
      },

      // ── MCP lane (middle): MCP Gateway → Orchestrator → Kubernetes/GitHub ──
      {
        id: 'mcp-gateway',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 15, y: 0 },
        data: { label: 'MCP Gateway', highlighted: isMcp, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'mcp-orchestrator',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 160, y: 0 },
        data: { label: 'MCP Orchestrator', highlighted: isMcp, highlightColor },
        draggable: false,
        selectable: false,
      },

      // ── LLM lane (bottom): LLM Gateway → Security Policies → providers ──
      {
        id: 'llm-gateway',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 15, y: 120 },
        data: { label: 'LLM Gateway', highlighted: isProxy, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'security-policies',
        type: 'architecture',
        position: { x: ARCHESTRA_GROUP_X + 150, y: 120 },
        data: { label: 'Security Policies\nand Subagents', highlighted: isProxy, highlightColor },
        draggable: false,
        selectable: false,
      },

      // ── A2A clients (standalone, top-left) ──
      {
        id: 'slack',
        type: 'architecture',
        position: { x: AGENTS_GROUP_X + 15, y: -200 },
        data: { label: 'Slack', highlighted: isA2a, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'ms-teams',
        type: 'architecture',
        position: { x: AGENTS_GROUP_X + 15, y: -165 },
        data: { label: 'MS Teams', highlighted: isA2a, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'webhook',
        type: 'architecture',
        position: { x: AGENTS_GROUP_X + 15, y: -130 },
        data: { label: 'Webhook', highlighted: isA2a, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'agent-langgraph',
        type: 'architecture',
        position: { x: AGENTS_GROUP_X + 15, y: -95 },
        data: { label: 'Langgraph', highlighted: isA2a, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'agent-bedrock',
        type: 'architecture',
        position: { x: AGENTS_GROUP_X + 15, y: -60 },
        data: { label: 'Bedrock AgentCore', highlighted: isA2a, highlightColor },
        draggable: false,
        selectable: false,
      },

      // ── External Agents group (lower-left): MCP + LLM agent frameworks ──
      {
        id: 'agents-group',
        type: 'architectureGroup',
        position: { x: AGENTS_GROUP_X, y: 10 },
        data: { label: 'External Agents', width: 180, height: 245, highlighted: isProxy || isMcp, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'agent-cursor',
        type: 'architecture',
        position: { x: AGENTS_GROUP_X + 15, y: 58 },
        data: { label: "Developer's Cursor", highlighted: isMcp, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'agent-n8n',
        type: 'architecture',
        position: { x: AGENTS_GROUP_X + 15, y: 95 },
        data: { label: 'n8n', highlighted: isProxy || isMcp, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'agent-support',
        type: 'architecture',
        position: { x: AGENTS_GROUP_X + 15, y: 145 },
        data: { label: 'Support Agent', highlighted: isProxy, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'agent-claude-code',
        type: 'architecture',
        position: { x: AGENTS_GROUP_X + 15, y: 182 },
        data: { label: 'Claude Code', highlighted: isProxy, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'agent-ms-foundry',
        type: 'architecture',
        position: { x: AGENTS_GROUP_X + 15, y: 219 },
        data: { label: 'MS Foundry', highlighted: isProxy, highlightColor },
        draggable: false,
        selectable: false,
      },

      // ── Kubernetes group (right, MCP lane) ──
      {
        id: 'kubernetes-group',
        type: 'architectureGroup',
        position: { x: KUBERNETES_GROUP_X, y: -55 },
        data: { label: 'Kubernetes', width: 165, height: 150, highlighted: isMcp, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'jira-mcp',
        type: 'architecture',
        position: { x: KUBERNETES_GROUP_X + 15, y: -23 },
        data: { label: 'Jira MCP', highlighted: isMcp, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'servicenow-mcp',
        type: 'architecture',
        position: { x: KUBERNETES_GROUP_X + 15, y: 15 },
        data: { label: 'ServiceNow MCP', highlighted: isMcp, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'custom-mcp',
        type: 'architecture',
        position: { x: KUBERNETES_GROUP_X + 15, y: 53 },
        data: { label: 'Custom MCP', highlighted: isMcp, highlightColor },
        draggable: false,
        selectable: false,
      },

      // ── Remote MCP Servers group (right, MCP lane) ──
      {
        id: 'remote-group',
        type: 'architectureGroup',
        position: { x: REMOTE_GROUP_X, y: 108 },
        data: { label: 'Remote MCP Servers', width: 165, height: 70, highlighted: isMcp, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'github-mcp',
        type: 'architecture',
        position: { x: REMOTE_GROUP_X + 15, y: 138 },
        data: { label: 'GitHub MCP', highlighted: isMcp, highlightColor },
        draggable: false,
        selectable: false,
      },

      // ── LLM Providers group (right, LLM lane) ──
      {
        id: 'llm-group',
        type: 'architectureGroup',
        position: { x: LLM_GROUP_X, y: 200 },
        data: { label: 'LLM Providers', width: 165, height: 195, highlighted: isProxy, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'openai',
        type: 'architecture',
        position: { x: LLM_GROUP_X + 15, y: 232 },
        data: { label: 'OpenAI', highlighted: isProxy, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'gemini',
        type: 'architecture',
        position: { x: LLM_GROUP_X + 15, y: 267 },
        data: { label: 'Gemini', highlighted: isProxy, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'claude',
        type: 'architecture',
        position: { x: LLM_GROUP_X + 15, y: 302 },
        data: { label: 'Claude', highlighted: isProxy, highlightColor },
        draggable: false,
        selectable: false,
      },
      {
        id: 'more-llm',
        type: 'architecture',
        position: { x: LLM_GROUP_X + 15, y: 337 },
        data: { label: 'and more...', highlighted: isProxy, highlightColor },
        draggable: false,
        selectable: false,
      },
    ].map((n) => ({ ...n, draggable: n.type === 'architecture' }));
  }, [activeTab]);

  // Local node state so individual nodes can be dragged. Group container boxes
  // stay anchored (draggable is set per type above).
  const [nodes, setNodes, onNodesChange] = useNodesState(computedNodes);

  // When the active tab changes, refresh highlight data while preserving any
  // positions the user has dragged nodes to.
  useEffect(() => {
    setNodes((prev) => {
      const prevPositions = new Map(prev.map((n) => [n.id, n.position]));
      return computedNodes.map((n) => ({ ...n, position: prevPositions.get(n.id) ?? n.position }));
    });
  }, [computedNodes, setNodes]);

  const edges: Edge[] = useMemo(() => {
    const isProxy = activeTab === 'proxy';
    const isMcp = activeTab === 'mcp';
    const isA2a = activeTab === 'a2a';

    const baseEdgeStyle = {
      strokeWidth: 1.5,
      strokeDasharray: '5,5',
    };

    const highlightedEdgeStyle = (color: HighlightColor) => ({
      strokeWidth: 2,
      stroke: HIGHLIGHT_COLORS[color],
      strokeDasharray: '0',
    });

    return [
      // Agent to MCP Gateway connections
      {
        id: 'cursor-gw',
        source: 'agent-cursor',
        target: 'mcp-gateway',
        style: isMcp ? highlightedEdgeStyle('chart-2') : baseEdgeStyle,
      },
      {
        id: 'n8n-gw',
        source: 'agent-n8n',
        target: 'mcp-gateway',
        style: isMcp ? highlightedEdgeStyle('chart-2') : baseEdgeStyle,
      },

      // Agent to LLM Gateway connections
      {
        id: 'n8n-llm',
        source: 'agent-n8n',
        target: 'llm-gateway',
        style: isProxy ? highlightedEdgeStyle('chart-1') : baseEdgeStyle,
      },
      {
        id: 'support-llm',
        source: 'agent-support',
        target: 'llm-gateway',
        style: isProxy ? highlightedEdgeStyle('chart-1') : baseEdgeStyle,
      },
      {
        id: 'claude-code-llm',
        source: 'agent-claude-code',
        target: 'llm-gateway',
        style: isProxy ? highlightedEdgeStyle('chart-1') : baseEdgeStyle,
      },
      {
        id: 'ms-foundry-llm',
        source: 'agent-ms-foundry',
        target: 'llm-gateway',
        style: isProxy ? highlightedEdgeStyle('chart-1') : baseEdgeStyle,
      },

      // MCP Gateway to Orchestrator
      {
        id: 'gw-orch',
        source: 'mcp-gateway',
        target: 'mcp-orchestrator',
        style: isMcp ? highlightedEdgeStyle('chart-2') : baseEdgeStyle,
      },

      // Orchestrator to Kubernetes MCPs
      {
        id: 'orch-jira',
        source: 'mcp-orchestrator',
        target: 'jira-mcp',
        style: isMcp ? highlightedEdgeStyle('chart-2') : baseEdgeStyle,
      },
      {
        id: 'orch-servicenow',
        source: 'mcp-orchestrator',
        target: 'servicenow-mcp',
        style: isMcp ? highlightedEdgeStyle('chart-2') : baseEdgeStyle,
      },
      {
        id: 'orch-custom',
        source: 'mcp-orchestrator',
        target: 'custom-mcp',
        style: isMcp ? highlightedEdgeStyle('chart-2') : baseEdgeStyle,
      },

      // MCP Gateway to Remote MCP
      {
        id: 'gw-github',
        source: 'mcp-gateway',
        target: 'github-mcp',
        style: isMcp ? highlightedEdgeStyle('chart-2') : baseEdgeStyle,
      },

      // LLM Gateway to Security Policies
      {
        id: 'llm-security',
        source: 'llm-gateway',
        target: 'security-policies',
        style: isProxy ? highlightedEdgeStyle('chart-1') : baseEdgeStyle,
      },

      // Security Policies to LLM Providers
      {
        id: 'security-openai',
        source: 'security-policies',
        target: 'openai',
        style: isProxy ? highlightedEdgeStyle('chart-1') : baseEdgeStyle,
      },
      {
        id: 'security-gemini',
        source: 'security-policies',
        target: 'gemini',
        style: isProxy ? highlightedEdgeStyle('chart-1') : baseEdgeStyle,
      },
      {
        id: 'security-claude',
        source: 'security-policies',
        target: 'claude',
        style: isProxy ? highlightedEdgeStyle('chart-1') : baseEdgeStyle,
      },

      // External A2A clients to A2A Gateway
      {
        id: 'slack-a2a',
        source: 'slack',
        target: 'a2a-gateway',
        style: isA2a ? highlightedEdgeStyle('chart-3') : baseEdgeStyle,
      },
      {
        id: 'ms-teams-a2a',
        source: 'ms-teams',
        target: 'a2a-gateway',
        style: isA2a ? highlightedEdgeStyle('chart-3') : baseEdgeStyle,
      },
      {
        id: 'webhook-a2a',
        source: 'webhook',
        target: 'a2a-gateway',
        style: isA2a ? highlightedEdgeStyle('chart-3') : baseEdgeStyle,
      },
      {
        id: 'langgraph-a2a',
        source: 'agent-langgraph',
        target: 'a2a-gateway',
        style: isA2a ? highlightedEdgeStyle('chart-3') : baseEdgeStyle,
      },
      {
        id: 'bedrock-a2a',
        source: 'agent-bedrock',
        target: 'a2a-gateway',
        style: isA2a ? highlightedEdgeStyle('chart-3') : baseEdgeStyle,
      },

      // A2A Gateway to Internal agents
      {
        id: 'a2a-chat',
        source: 'a2a-gateway',
        target: 'chat-agent',
        style: isA2a ? highlightedEdgeStyle('chart-3') : baseEdgeStyle,
      },
      {
        id: 'a2a-accountant',
        source: 'a2a-gateway',
        target: 'accountant-agent',
        style: isA2a ? highlightedEdgeStyle('chart-3') : baseEdgeStyle,
      },
      {
        id: 'a2a-ai-sre',
        source: 'a2a-gateway',
        target: 'ai-sre-agent',
        style: isA2a ? highlightedEdgeStyle('chart-3') : baseEdgeStyle,
      },
      // AI SRE to Observability and Coding
      {
        id: 'sre-observability',
        source: 'ai-sre-agent',
        target: 'observability-agent',
        style: isA2a ? highlightedEdgeStyle('chart-3') : baseEdgeStyle,
      },
      {
        id: 'sre-coding',
        source: 'ai-sre-agent',
        target: 'coding-agent',
        style: isA2a ? highlightedEdgeStyle('chart-3') : baseEdgeStyle,
      },
    ];
  }, [activeTab]);

  return (
    <div ref={containerRef} className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        nodeTypes={nodeTypes}
        colorMode="light"
        fitView
        fitViewOptions={{ padding: 0.1, minZoom: 0.01, maxZoom: 2 }}
        proOptions={{ hideAttribution: true }}
        panOnDrag={true}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        nodesDraggable
        nodesConnectable={false}
        elementsSelectable={false}
        preventScrolling={false}
        className="rounded-lg"
      >
        <Controls
          showInteractive={false}
          className="!bg-card !border-border !shadow-sm [&>button]:!bg-card [&>button]:!border-border [&>button]:!text-foreground [&>button:hover]:!bg-muted"
        />
      </ReactFlow>
    </div>
  );
}

export function ArchitectureDiagram() {
  const [activeTab, setActiveTab] = useState<ArchitectureTabType>('proxy');

  return (
    <div className="not-prose my-8 w-full">
      <div className="mb-3 flex flex-wrap justify-center gap-2">
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-muted"
              style={
                active
                  ? {
                      backgroundColor: HIGHLIGHT_COLORS[tab.color],
                      borderColor: HIGHLIGHT_COLORS[tab.color],
                      color: 'white',
                    }
                  : { borderColor: 'hsl(var(--border))' }
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div className="h-[460px] w-full overflow-hidden rounded-lg border border-border bg-card">
        <ReactFlowProvider>
          <ArchitectureDiagramInner activeTab={activeTab} />
        </ReactFlowProvider>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        Drag to pan. Select a gateway above to highlight its request flow.
      </p>
    </div>
  );
}
