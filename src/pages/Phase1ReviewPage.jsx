import React from "react";
import Card from "@components/ui/Card";
import Badge from "@components/ui/Badge";

const REVIEW_ITEMS = [
  {
    title: "Codebase & Hosting Audit",
    desc: "Architecture, maintainability, database schema, hosting setup, and vendor handover status.",
    status: "In Progress",
    variant: "warning",
  },
  {
    title: "Gap Verification",
    desc: "Missing M&E metric capture/scoring, absent per-dimension progress views, incomplete document vaulting, missing caregiver/donor modules.",
    status: "Completed",
    variant: "success",
  },
  {
    title: "Data Hygiene Remediation",
    desc: "Separation of synthetic/anonymised test records from real children's records. Staging currently mixes placeholder and live records.",
    status: "Action Required",
    variant: "danger",
  },
  {
    title: "Architectural Recommendation",
    desc: "Recommend extend, modular pilot, or full replacement of Phase 1 codebase.",
    status: "Pending",
    variant: "info",
  },
];

export default function Phase1ReviewPage() {
  return (
    <div>
      <h1 className="page-title">Phase 1 Platform Review</h1>
      <p className="page-subtitle">Extend-vs.-Rebuild assessment · orphan7.vergelabs.dev</p>

      <div className="review-grid">
        {REVIEW_ITEMS.map((item, i) => (
          <Card key={i}>
            <div className="metric-card-header">
              <h3 className="metric-name">{item.title}</h3>
              <Badge variant={item.variant}>{item.status}</Badge>
            </div>
            <p className="text-muted" style={{ fontSize: "0.85rem" }}>
              {item.desc}
            </p>
          </Card>
        ))}
      </div>

      <Card style={{ marginTop: "1.5rem" }}>
        <h2 className="section-title-sm">Technical Assessment Summary</h2>
        <ul style={{ fontSize: "0.9rem", color: "var(--text-muted)", paddingLeft: "1.25rem", lineHeight: 1.8 }}>
          <li>
            <strong>Hosting:</strong> Phase 1 is hosted on a shared VPS with limited scalability. Cloud Run + Firebase
            would provide managed autoscaling.
          </li>
          <li>
            <strong>Database:</strong> Current schema uses flat activity tabs rather than relational Child Code ↔
            Dimension ↔ Metric ID links.
          </li>
          <li>
            <strong>M&E Gap:</strong> No scoring engine exists. Metric targets are hard-coded in forms rather than
            stored as admin-configurable records.
          </li>
          <li>
            <strong>Data Hygiene:</strong> Staging contains 14 live child records mixed with 43 synthetic records — must
            be cleaned before active development.
          </li>
          <li>
            <strong>Recommendation:</strong> Proceed with modular Phase 2 pilot on Google AI Studio / Gemini stack;
            evaluate Phase 1 codebase for reusable UI components only. Full replacement recommended in production.
          </li>
        </ul>
      </Card>
    </div>
  );
}
