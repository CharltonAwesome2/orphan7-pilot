import React, { useState } from "react";
import Card from "@components/ui/Card";
import Badge from "@components/ui/Badge";
import { children, caregivers, careCircle, metricDefinitions, metricRecords } from "@data/mockData";
import { evaluateRecord } from "@utils/scoring";

export default function CapturePage() {
  const [subjectId, setSubjectId] = useState("child-1");
  const [metricId, setMetricId] = useState("M-CH-01");
  const [value, setValue] = useState("");
  const [period, setPeriod] = useState("2025-04");
  const [submitted, setSubmitted] = useState(false);

  const subjectMetrics = metricDefinitions.filter((m) =>
    subjectId.startsWith("child")
      ? m.subject === "Child"
      : subjectId.startsWith("cg")
        ? m.subject === "Caregiver"
        : m.subject === "Spiritual Leader",
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div>
      <h1 className="page-title">Field Metric Capture</h1>
      <p className="page-subtitle">
        Mobile-first capture form - data entered at source, never re-typed at head office.
      </p>

      <Card style={{ maxWidth: 560 }}>
        {submitted && (
          <div className="alert-success">
            ✓ Metric record captured (simulated). In production this writes to Firestore with audit trail.
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label">Subject</label>
            <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="select-full">
              <optgroup label="Children">
                {children.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.code})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Caregivers">
                {caregivers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Spiritual Leaders">
                {careCircle
                  .filter((c) => c.role === "Spiritual Leader")
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </optgroup>
            </select>
          </div>

          <div className="form-field">
            <label className="form-label">Metric</label>
            <select value={metricId} onChange={(e) => setMetricId(e.target.value)} className="select-full">
              {subjectMetrics.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.id} - {m.name} ({m.dimension})
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label className="form-label">Period</label>
            <input
              type="text"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              placeholder="e.g. 2025-04 or 2025-Q2"
              className="input-full"
            />
          </div>

          <div className="form-field-lg">
            <label className="form-label">Captured Value</label>
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              required
              placeholder="e.g. 85 or Yes"
              className="input-full"
            />
          </div>

          <button type="submit" className="btn-primary">
            Submit Metric Record
          </button>
        </form>
      </Card>

      <Card style={{ marginTop: "1.5rem" }}>
        <h2 className="section-title-sm">Recent Captures (mock)</h2>
        <table className="table table-compact">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Metric</th>
              <th>Period</th>
              <th>Value</th>
              <th>Status</th>
              <th>Captured By</th>
            </tr>
          </thead>
          <tbody>
            {metricRecords.slice(0, 6).map((r) => {
              const child = children.find((c) => c.id === r.subjectId);
              const metric = metricDefinitions.find((m) => m.id === r.metricId);
              const evaluation = evaluateRecord(r, metric);
              return (
                <tr key={r.id}>
                  <td>{child?.name || r.subjectId}</td>
                  <td>{metric?.name || r.metricId}</td>
                  <td>{r.period}</td>
                  <td>{r.value}</td>
                  <td>
                    <Badge
                      variant={
                        evaluation.status === "met"
                          ? "success"
                          : evaluation.status === "partly-met"
                            ? "warning"
                            : evaluation.status === "not-met"
                              ? "danger"
                              : evaluation.status === "overdue"
                                ? "danger"
                                : evaluation.status === "pending"
                                  ? "info"
                                  : "default"
                      }
                    >
                      {evaluation.status}
                    </Badge>
                  </td>
                  <td>{r.capturedBy}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
