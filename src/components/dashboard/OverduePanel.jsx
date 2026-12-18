import React from "react";
import Card from "@components/ui/Card";
import Badge from "@components/ui/Badge";
import { children, metricDefinitions, metricRecords } from "@data/mockData";
import { evaluateRecord } from "@utils/scoring";

export default function OverduePanel() {
  const now = new Date();
  const overdue = [];

  for (const child of children) {
    const childDefs = metricDefinitions.filter((d) => d.subject === "Child");
    for (const def of childDefs) {
      const rec = metricRecords.find((r) => r.subjectId === child.id && r.metricId === def.id);
      if (!rec) {
        overdue.push({
          child: child.name,
          code: child.code,
          metric: def.name,
          dimension: def.dimension,
          status: "overdue",
        });
      } else {
        const ev = evaluateRecord(rec, def, now);
        if (ev.status === "overdue") {
          overdue.push({
            child: child.name,
            code: child.code,
            metric: def.name,
            dimension: def.dimension,
            status: "overdue",
          });
        }
      }
    }
  }

  return (
    <Card style={{ marginTop: "1.5rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <h2 className="section-title-sm" style={{ marginBottom: 0 }}>
          Overdue Captures
        </h2>
        <Badge variant={overdue.length ? "danger" : "success"}>{overdue.length} overdue</Badge>
      </div>
      {overdue.length === 0 ? (
        <p className="text-muted" style={{ fontSize: "0.9rem" }}>
          No overdue captures. 🎉
        </p>
      ) : (
        <table className="table table-compact">
          <thead>
            <tr>
              <th>Child</th>
              <th>Code</th>
              <th>Metric</th>
              <th>Dimension</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {overdue.slice(0, 10).map((row, i) => (
              <tr key={i}>
                <td>{row.child}</td>
                <td className="text-muted">{row.code}</td>
                <td>{row.metric}</td>
                <td>{row.dimension}</td>
                <td>
                  <Badge variant="danger">{row.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  );
}
