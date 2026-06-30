'use client';

// Architecture diagram with an Overview ⇄ Technical toggle.
//
// Ported verbatim from the Archestra Website Claude Design project (docs.html,
// figure #archfig) so the rendered output is pixel-identical to the design.
// The two hand-drawn SVGs are injected as raw markup; the design's inline
// toggle <script> is replaced with React state. The design's CSS custom
// properties (--bg, --rule, --fg …) are resolved here to their concrete
// light-theme values so the figure does not depend on the site's token system.
import { useState } from 'react';

type View = 'overview' | 'technical';

const FIG_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Patrick+Hand&display=swap');
#archfig{--ax-fill:#1e2024;--ax-stroke:#3b3e45;--ax-grp:#cdd1d6;--ax-grp-bg:rgba(20,22,26,.018);
  --ax-conn:#9aa0a6;--ax-lab:#5f656c;--ax-card:#fff;
  --af-bg:oklch(99% 0.002 240);--af-bg-sunk:oklch(97% 0.003 240);--af-rule:oklch(90% 0.005 240);
  --af-fg:oklch(15% 0.01 240);--af-fg-muted:oklch(45% 0.01 240);--af-fg-faint:oklch(62% 0.008 240);
  --af-font-body:"Inter Tight","Inter",system-ui,-apple-system,sans-serif;margin:26px 0 8px;}
#archfig .af-head{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:12px;flex-wrap:wrap;}
#archfig .af-seg{display:inline-flex;background:var(--af-bg-sunk);border:1px solid var(--af-rule);
  border-radius:8px;padding:3px;gap:2px;}
#archfig .af-seg button{font-family:var(--af-font-body);font-size:13px;font-weight:500;line-height:1;
  padding:7px 14px;border:0;border-radius:6px;background:transparent;color:var(--af-fg-muted);cursor:pointer;
  transition:background .15s,color .15s;}
#archfig .af-seg button:hover{color:var(--af-fg);}
#archfig .af-seg button[aria-selected="true"]{background:var(--af-fg);color:var(--af-bg);}
#archfig .af-card{border:1px solid var(--af-rule);border-radius:12px;background:var(--ax-card);
  padding:20px 18px;overflow:hidden;}
#archfig .af-panel{display:none;}
#archfig .af-panel.is-on{display:block;}
#archfig svg{display:block;width:100%;height:auto;}
#archfig .dbox{fill:var(--ax-fill);stroke:var(--ax-stroke);stroke-width:1.2;}
#archfig .dboxstack{fill:#f1f2f4;stroke:#cfd3d8;stroke-width:1.2;}
#archfig .dlab{fill:#fff;font-family:'Patrick Hand',cursive;text-anchor:middle;}
#archfig .grp{fill:var(--ax-grp-bg);stroke:var(--ax-grp);stroke-width:1.3;}
#archfig .grpdash{fill:none;stroke:var(--ax-grp);stroke-width:1.3;stroke-dasharray:2 5;stroke-linecap:round;}
#archfig .gtitle{fill:#42454b;font-family:'Patrick Hand',cursive;font-size:17px;}
#archfig .conn{fill:none;stroke:var(--ax-conn);stroke-width:1.6;}
#archfig .dash{stroke-dasharray:6 6;}
#archfig .clab{fill:var(--ax-lab);font-family:'Patrick Hand',cursive;font-size:13.5px;}
#archfig .clab-bg{fill:none;}
#archfig .axline{stroke:#bcc1c7;stroke-width:1.6;stroke-dasharray:2 6;stroke-linecap:round;}
#archfig .axcap{fill:#7a8088;font-family:'Patrick Hand',cursive;font-size:15px;text-anchor:middle;}
#archfig .anno{fill:#4a4e54;font-family:'Patrick Hand',cursive;font-size:16px;}
`;

const OVERVIEW_SVG = `
<svg viewBox="22 30 781 505" role="img" aria-label="Archestra overview: layered components from non-technical to technical users">
  <defs>
    <marker id="af-ah" markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto">
      <path d="M0,0 L9,4.5 L0,9 Z" fill="var(--ax-conn)"/>
    </marker>
  </defs>
  <!-- vertical user axis -->
  <line class="axline" x1="72" y1="92" x2="72" y2="470"/>
  <path d="M72,84 L66,98 L78,98 Z" fill="#bcc1c7"/>
  <text class="axcap" x="72" y="58">Non-technical</text>
  <text class="axcap" x="72" y="76">users</text>
  <text class="axcap" x="72" y="500">Technical</text>
  <text class="axcap" x="72" y="518">users</text>

  <!-- row 1 -->
  <rect class="dbox" x="262" y="90" width="232" height="54" rx="11"/>
  <text class="dlab" x="378" y="121" font-size="22">Agentic Chat</text>
  <line class="conn dash" x1="500" y1="117" x2="556" y2="117" marker-end="url(#af-ah)"/>
  <text class="anno" x="568" y="111">&#8220;Check if the contractor report aligns</text>
  <text class="anno" x="568" y="132">with the project timeline.&#8221;</text>

  <!-- row 2 -->
  <rect class="dbox" x="240" y="180" width="254" height="54" rx="11"/>
  <text class="dlab" x="367" y="211" font-size="22">Agent Runtime</text>
  <line class="conn dash" x1="500" y1="207" x2="556" y2="207" marker-end="url(#af-ah)"/>
  <text class="anno" x="568" y="201">I want the agent to send me a daily</text>
  <text class="anno" x="568" y="222">report on Project X.</text>

  <!-- row 3 -->
  <rect class="dbox" x="206" y="270" width="196" height="54" rx="11"/>
  <text class="dlab" x="304" y="301" font-size="20">MCP Orchestrator</text>
  <rect class="dbox" x="414" y="270" width="80" height="54" rx="11"/>
  <text class="dlab" x="454" y="301" font-size="22">RAG</text>
  <line class="conn dash" x1="500" y1="297" x2="556" y2="297" marker-end="url(#af-ah)"/>
  <text class="anno" x="568" y="291">I&#8217;m building an agent using n8n, and I</text>
  <text class="anno" x="568" y="312">need it to access our corporate data.</text>

  <!-- row 4 -->
  <rect class="dbox" x="190" y="360" width="304" height="54" rx="11"/>
  <text class="dlab" x="342" y="391" font-size="22">LLM &amp; MCP Proxies</text>
  <line class="conn dash" x1="500" y1="387" x2="556" y2="387" marker-end="url(#af-ah)"/>
  <text class="anno" x="568" y="381">I&#8217;m building an agent using LangChain,</text>
  <text class="anno" x="568" y="402">and I want to make it production-ready.</text>

  <!-- row 5 -->
  <rect class="dbox" x="160" y="450" width="244" height="54" rx="11"/>
  <text class="dlab" x="282" y="481" font-size="20">Security &amp; Guardrails</text>
  <rect class="dbox" x="420" y="450" width="318" height="54" rx="11"/>
  <text class="dlab" x="579" y="481" font-size="20">Observability &amp; Cost Tracking</text>
</svg>
`;

const TECHNICAL_SVG = `
<svg viewBox="8 50 1190 790" role="img" aria-label="Archestra technical architecture: identity, clients, control plane and infrastructure">
  <defs>
    <marker id="af-ah2" markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto">
      <path d="M0,0 L9,4.5 L0,9 Z" fill="var(--ax-conn)"/>
    </marker>
    <marker id="af-ahd" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="var(--ax-fill)"/>
    </marker>
  </defs>

  <!-- outer platform boundary -->
  <rect x="20" y="62" width="1160" height="766" rx="22" fill="none" stroke="var(--ax-grp)" stroke-width="1.4" opacity="0.7"/>

  <!-- ===== connectors (under boxes) ===== -->
  <!-- IDP auth bus (top) -> Archestra UI -->
  <path d="M720,105 H150 V214" fill="none" stroke="var(--ax-fill)" stroke-width="2.2" stroke-dasharray="2 7" stroke-linecap="round"/>
  <!-- IDP -> Local MCP (right rail) -->
  <path d="M1020,105 H1118 V576 H1026" fill="none" stroke="var(--ax-fill)" stroke-width="2.2" stroke-dasharray="2 7" stroke-linecap="round" marker-end="url(#af-ahd)"/>
  <!-- Clients merge bus -> MCP Proxy & LLM Proxy -->
  <path class="conn dash" d="M328,311 H400"/>
  <path class="conn dash" d="M328,523 H400"/>
  <path class="conn dash" d="M328,699 H400"/>
  <path class="conn dash" d="M400,311 V699"/>
  <path class="conn dash" d="M400,441 H462" marker-end="url(#af-ah2)"/>
  <path class="conn dash" d="M400,495 H462" marker-end="url(#af-ah2)"/>
  <!-- Agent Runtime -> Dagger (sandbox) -->
  <path class="conn" d="M738,279 H820 V504 H878" marker-end="url(#af-ah2)"/>
  <!-- RAG -> Postgres -->
  <path d="M738,333 H898" fill="none" stroke="#b8bdc3" stroke-width="1.8" marker-end="url(#af-ah2)"/>
  <!-- MCP Proxy -> split -> Remote MCP (trunk) & Local MCP (branch) -->
  <path d="M738,444 H800 V654 H878" fill="none" stroke="var(--ax-fill)" stroke-width="2.2" marker-end="url(#af-ahd)"/>
  <path d="M800,576 H878" fill="none" stroke="var(--ax-fill)" stroke-width="2.2" marker-end="url(#af-ahd)"/>
  <!-- LLM Proxy -> Model Providers -->
  <path d="M738,495 H780 V724 H878" fill="none" stroke="var(--ax-fill)" stroke-width="2.2" marker-end="url(#af-ahd)"/>
  <!-- Observability -> Grafana (OTEL) -->
  <path class="conn dash" d="M738,603 H760 V790 H878" marker-end="url(#af-ah2)"/>

  <!-- ===== IDP (top) ===== -->
  <rect class="dbox" x="720" y="80" width="300" height="50" rx="12"/>
  <text class="dlab" x="870" y="102" font-size="17">IDP</text>
  <text class="dlab" x="870" y="120" font-size="12.5" fill="#c4c7cc">Okta &#183; Entra ID &#183; Keystone</text>

  <!-- ===== LEFT: clients ===== -->
  <text class="gtitle" x="66" y="204">Archestra UI</text>
  <rect class="grp" x="62" y="214" width="266" height="194" rx="12"/>
  <g class="dlab" font-size="14">
    <rect class="dbox" x="76" y="230" width="114" height="38" rx="9"/><text x="133" y="254">Agentic Chat</text>
    <rect class="dbox" x="200" y="230" width="114" height="38" rx="9"/><text x="257" y="254">MCP Apps Builder</text>
    <rect class="dbox" x="76" y="276" width="114" height="38" rx="9"/><text x="133" y="300">Skill Registry</text>
    <rect class="dbox" x="200" y="276" width="114" height="38" rx="9"/><text x="257" y="300">MCP Registry</text>
    <rect class="dbox" x="76" y="322" width="114" height="38" rx="9"/><text x="133" y="346">User Mgmt</text>
    <rect class="dbox" x="200" y="322" width="114" height="38" rx="9"/><text x="257" y="346">Cost Tracking</text>
  </g>

  <text class="gtitle" x="66" y="448">Agent Framework</text>
  <rect class="grp" x="62" y="458" width="266" height="130" rx="12"/>
  <g class="dlab" font-size="14">
    <rect class="dbox" x="76" y="472" width="114" height="38" rx="9"/><text x="133" y="496">n8n</text>
    <rect class="dbox" x="200" y="472" width="114" height="38" rx="9"/><text x="257" y="496">LangChain</text>
    <rect class="dbox" x="76" y="518" width="114" height="38" rx="9"/><text x="133" y="542">Pydantic</text>
    <rect class="dbox" x="200" y="518" width="114" height="38" rx="9"/><text x="257" y="542">&#183; &#183; &#183;</text>
  </g>

  <text class="gtitle" x="66" y="624">Dev Agents</text>
  <rect class="grp" x="62" y="634" width="266" height="130" rx="12"/>
  <g class="dlab" font-size="14">
    <rect class="dbox" x="76" y="648" width="114" height="38" rx="9"/><text x="133" y="672">Claude Code</text>
    <rect class="dbox" x="200" y="648" width="114" height="38" rx="9"/><text x="257" y="672">Claude Desktop</text>
    <rect class="dbox" x="76" y="694" width="114" height="38" rx="9"/><text x="133" y="718">GitHub Copilot</text>
    <rect class="dbox" x="200" y="694" width="114" height="38" rx="9"/><text x="257" y="718">Cursor</text>
  </g>

  <!-- ===== MIDDLE: Archestra Platform ===== -->
  <rect class="grp" x="440" y="206" width="320" height="478" rx="16"/>
  <text x="600" y="240" class="gtitle" font-size="18" text-anchor="middle">Archestra Platform</text>
  <g class="dlab" font-size="17">
    <rect class="dbox" x="462" y="258" width="276" height="42" rx="11"/><text x="600" y="285">Agent Runtime</text>
    <rect class="dbox" x="462" y="312" width="276" height="42" rx="11"/><text x="600" y="339">RAG</text>
    <rect class="dbox" x="462" y="366" width="276" height="42" rx="11"/><text x="600" y="393">MCP Orchestrator</text>
    <rect class="dbox" x="462" y="420" width="276" height="42" rx="11"/><text x="600" y="447">MCP Proxy</text>
    <rect class="dbox" x="462" y="474" width="276" height="42" rx="11"/><text x="600" y="491">LLM Proxy</text><text x="600" y="508" font-size="11" fill="#c4c7cc">(Native / OpenAI Compat)</text>
    <rect class="dbox" x="462" y="528" width="276" height="42" rx="11"/><text x="600" y="555">&#128737; Security / Guardrails</text>
    <rect class="dbox" x="462" y="582" width="276" height="42" rx="11"/><text x="600" y="609">Observability</text>
  </g>

  <!-- ===== RIGHT: infrastructure ===== -->
  <!-- K8s isolation region -->
  <rect class="grpdash" x="852" y="458" width="316" height="156" rx="14"/>
  <!-- postgres cylinder -->
  <path class="dbox" d="M900,300 a80,18 0 0 1 160,0 V414 a80,18 0 0 1 -160,0 Z"/>
  <ellipse cx="980" cy="300" rx="80" ry="18" fill="none" stroke="var(--ax-stroke)" stroke-width="1.2"/>
  <text class="dlab" x="980" y="366" font-size="20">Postgres</text>
  <!-- dagger -->
  <rect class="dbox" x="880" y="480" width="150" height="48" rx="11"/>
  <text class="dlab" x="955" y="510" font-size="17">Dagger</text>
  <!-- local mcp (stacked) -->
  <rect class="dboxstack" x="888" y="560" width="142" height="48" rx="11"/>
  <rect class="dbox" x="880" y="552" width="142" height="48" rx="11"/>
  <text class="dlab" x="951" y="582" font-size="16">Local MCP</text>
  <!-- remote mcp (dashed, external) -->
  <rect x="880" y="630" width="184" height="48" rx="11" fill="none" stroke="var(--ax-fill)" stroke-width="1.6" stroke-dasharray="2 5"/>
  <text x="972" y="660" font-size="16" text-anchor="middle" fill="var(--ax-fill)" font-family="'Patrick Hand',cursive">Remote MCP</text>
  <!-- model providers (external) -->
  <rect class="dbox" x="880" y="700" width="184" height="48" rx="11"/>
  <text class="dlab" x="972" y="722" font-size="17">Model Providers</text>
  <text class="dlab" x="972" y="739" font-size="11" fill="#c4c7cc">(Cloud / OSS)</text>
  <!-- observability backend -->
  <rect class="dbox" x="880" y="768" width="216" height="44" rx="11"/>
  <text class="dlab" x="988" y="795" font-size="16">Grafana / Splunk / etc</text>

  <!-- ===== connector labels (over lines) ===== -->
  <g text-anchor="middle">
    <rect class="clab-bg" x="302" y="96" width="266" height="17"/>
    <text class="clab" x="435" y="100" font-size="14">AuthN / AuthZ / Groups sync / RBAC</text>

    <rect class="clab-bg" x="344" y="405" width="118" height="30"/>
    <text class="clab" x="388" y="416">OAuth2.0 / OAuth2.1</text>
    <text class="clab" x="388" y="431">JWKS / OBO</text>

    <rect class="clab-bg" x="340" y="453" width="126" height="30"/>
    <text class="clab" x="388" y="464">OAuth2.0 / JWKS / OBO</text>
    <text class="clab" x="388" y="479">Virtual API keys</text>

    <rect class="clab-bg" x="760" y="270" width="70" height="17"/>
    <text class="clab" x="795" y="274">Sandbox</text>

    <rect class="clab-bg" x="784" y="324" width="66" height="17"/>
    <text class="clab" x="817" y="328">PGVector</text>

    <rect class="clab-bg" x="798" y="560" width="80" height="16"/>
    <text class="clab" x="838" y="571">k8s operator</text>

    <rect class="clab-bg" x="1126" y="458" width="60" height="66"/>
    <text class="clab" x="1152" y="360">OBO /</text>
    <text class="clab" x="1152" y="376">OAUTH /</text>
    <text class="clab" x="1152" y="392">JWKS /</text>
    <text class="clab" x="1152" y="408">API KEYS</text>

    <rect class="clab-bg" x="782" y="783" width="50" height="17"/>
    <text class="clab" x="807" y="785" font-size="15">OTEL</text>

    <rect class="clab-bg" x="912" y="438" width="196" height="16"/>
    <text class="clab" x="1010" y="450" font-size="12" fill="#9aa0a6">K8s namespace / network isolation</text>
  </g>
</svg>
`;

export function ArchitectureDiagram() {
  const [view, setView] = useState<View>('overview');

  return (
    <figure id="archfig" className="not-prose">
      {/* Scoped styles ported from the Claude Design docs.html (#archfig). */}
      <style dangerouslySetInnerHTML={{ __html: FIG_CSS }} />

      <div className="af-head">
        <div className="af-seg" role="tablist" aria-label="Diagram view">
          <button type="button" role="tab" aria-selected={view === 'overview'} onClick={() => setView('overview')}>
            Overview
          </button>
          <button type="button" role="tab" aria-selected={view === 'technical'} onClick={() => setView('technical')}>
            Technical details
          </button>
        </div>
      </div>

      <div className="af-card">
        {/* Both SVGs are static, trusted markup ported verbatim from the design. */}
        <div
          className={`af-panel ${view === 'overview' ? 'is-on' : ''}`}
          data-panel="overview"
          dangerouslySetInnerHTML={{ __html: OVERVIEW_SVG }}
        />
        <div
          className={`af-panel ${view === 'technical' ? 'is-on' : ''}`}
          data-panel="technical"
          dangerouslySetInnerHTML={{ __html: TECHNICAL_SVG }}
        />
      </div>
    </figure>
  );
}
