import React from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewProps {
  kind: ProjectItem['previewKind'];
  title: string;
  screenshotUrl?: string;
  screenshotAlt?: string;
}

/**
 * Renders either a genuine lazy-loaded application screenshot when available
 * or a cohesive cosmic architecture schematic for concept/backend-first projects.
 */
export const ProjectPreview: React.FC<ProjectPreviewProps> = ({
  kind,
  title,
  screenshotUrl,
  screenshotAlt,
}) => {
  if (screenshotUrl) {
    return (
      <div className="project-preview project-preview-shot">
        <div className="preview-topbar">
          <span className="preview-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="preview-label">LIVE UI SCREENSHOT</span>
        </div>
        <div className="preview-screenshot-wrap">
          <img
            src={screenshotUrl}
            alt={screenshotAlt ?? `${title} application screenshot`}
            width={1920}
            height={912}
            loading="lazy"
            decoding="async"
            className="preview-screenshot-img"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="project-preview" aria-label={`${title} architecture preview`}>
      <div className="preview-topbar">
        <span className="preview-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="preview-label">
          ARCHITECTURE · {kind.replace('-', ' ').toUpperCase()}
        </span>
      </div>

      {kind === 'nutrition' && (
        <div className="preview-canvas preview-grid-2">
          <div className="preview-node">
            <span className="node-kicker">WATSONX · GRANITE</span>
            <div className="node-bar w-85" />
            <div className="node-bar w-65 accent-cyan" />
            <div className="node-pills">
              <span>RAG</span>
              <span>FAISS</span>
              <span>ChromaDB</span>
            </div>
          </div>
          <div className="preview-node">
            <span className="node-kicker">LANGFLOW AGENTS</span>
            <div className="flow-mini">
              <div className="flow-chip">Intake</div>
              <div className="flow-arrow">→</div>
              <div className="flow-chip active">Retrieve</div>
              <div className="flow-arrow">→</div>
              <div className="flow-chip">Plan</div>
            </div>
            <div className="node-bar w-75 accent-violet" />
          </div>
        </div>
      )}

      {kind === 'coding-agent' && (
        <div className="preview-canvas">
          <div className="code-loop">
            <div className="loop-step active">1. Execute</div>
            <span className="loop-sep">→</span>
            <div className="loop-step">2. Observe</div>
            <span className="loop-sep">→</span>
            <div className="loop-step accent">3. Self-Correct</div>
          </div>
          <div className="terminal-mini">
            <div>$ pytest tests/auth_flow.py</div>
            <div className="term-err">ERR: ImportError in module_b.py:42</div>
            <div className="term-ok">PATCH APPLIED (2 files) · PASS</div>
          </div>
        </div>
      )}

      {kind === 'threat' && (
        <div className="preview-canvas preview-grid-2">
          <div className="preview-node">
            <span className="node-kicker">BEHAVIORAL TELEMETRY</span>
            <div className="spark-bars">
              <span style={{ height: '38%' }} />
              <span style={{ height: '48%' }} />
              <span style={{ height: '32%' }} />
              <span style={{ height: '86%' }} className="bar-alert" />
              <span style={{ height: '54%' }} />
              <span style={{ height: '40%' }} />
            </div>
          </div>
          <div className="preview-node">
            <span className="node-kicker">SOC TRIAGE + XLSX</span>
            <div className="node-bar w-85" />
            <div className="node-bar w-55 accent-violet" />
            <div className="node-pills">
              <span>Anomaly</span>
              <span>Excel Report</span>
            </div>
          </div>
        </div>
      )}

      {kind === 'taskflow' && (
        <div className="preview-canvas preview-kanban">
          <div className="kanban-col">
            <span className="node-kicker">TO DO</span>
            <div className="kanban-card" />
            <div className="kanban-card short" />
          </div>
          <div className="kanban-col">
            <span className="node-kicker">IN FOCUS · 25:00</span>
            <div className="kanban-card active" />
            <div className="kanban-card" />
          </div>
          <div className="kanban-col">
            <span className="node-kicker">AI COPILOT</span>
            <div className="kanban-card violet" />
            <div className="kanban-card short" />
          </div>
        </div>
      )}

      {kind === 'food-rescue' && (
        <div className="preview-canvas preview-grid-2">
          <div className="preview-node">
            <span className="node-kicker">SURPLUS BATCHES</span>
            <div className="node-bar w-85 accent-cyan" />
            <div className="node-bar w-65" />
            <div className="node-pills">
              <span>Expiry Window</span>
              <span>Geo</span>
            </div>
          </div>
          <div className="preview-node">
            <span className="node-kicker">DISPATCH STATE</span>
            <div className="flow-mini">
              <div className="flow-chip">Listed</div>
              <div className="flow-arrow">→</div>
              <div className="flow-chip active">Claimed</div>
            </div>
            <div className="node-bar w-75" />
          </div>
        </div>
      )}

      {kind === 'rfq' && (
        <div className="preview-canvas">
          <div className="api-row">
            <span className="method post">POST</span>
            <span className="endpoint">/api/v1/rfqs</span>
            <span className="status-tag">201</span>
          </div>
          <div className="api-row">
            <span className="method get">GET</span>
            <span className="endpoint">/api/v1/rfqs/{'{id}'}/quotes</span>
            <span className="status-tag">200</span>
          </div>
          <div className="api-row">
            <span className="method patch">PATCH</span>
            <span className="endpoint">/api/v1/quotes/award</span>
            <span className="status-tag">FastAPI</span>
          </div>
        </div>
      )}

      {kind === 'onboarding' && (
        <div className="preview-canvas preview-grid-2">
          <div className="preview-node">
            <span className="node-kicker">JWT · RBAC GUARD</span>
            <div className="node-bar w-85 accent-violet" />
            <div className="node-bar w-65" />
            <div className="node-pills">
              <span>Provider</span>
              <span>Reviewer</span>
            </div>
          </div>
          <div className="preview-node">
            <span className="node-kicker">DOC VERIFICATION</span>
            <div className="flow-mini">
              <div className="flow-chip">Upload</div>
              <div className="flow-arrow">→</div>
              <div className="flow-chip active">Approved</div>
            </div>
            <div className="node-bar w-75 accent-cyan" />
          </div>
        </div>
      )}

      {kind === 'nova' && (
        <div className="preview-canvas">
          <div className="nova-grid">
            <div className="nova-pane">
              <span className="node-kicker">AGENT A · PLANNER</span>
              <div className="node-bar w-85 accent-violet" />
            </div>
            <div className="nova-pane central">
              <span className="node-kicker">SHARED CONTEXT BUS</span>
              <div className="node-bar w-75 accent-cyan" />
            </div>
            <div className="nova-pane">
              <span className="node-kicker">AGENT B · RUNNER</span>
              <div className="node-bar w-85" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
