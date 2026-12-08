"use client";

import { Check } from "lucide-react";
import { useId, useState } from "react";
import { rubric } from "@/content/profile";

const RADIUS = 30;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const verdicts = [
  { min: 100, label: "Ready to ship", note: "All four checks pass." },
  { min: 75, label: "Solid — one gap", note: "Close. Name the missing check." },
  { min: 50, label: "Mixed signals", note: "Useful, but not yet reliable." },
  { min: 25, label: "Needs another pass", note: "The rubric is doing its job." },
  { min: 0, label: "Start the rubric", note: "A score without criteria is noise." },
];

export function EvalDesk() {
  const titleId = useId();
  const [checked, setChecked] = useState<Set<string>>(
    () =>
      new Set(
        rubric.criteria
          .filter((criterion) => criterion.defaultChecked)
          .map((criterion) => criterion.id),
      ),
  );

  const score = Math.round((checked.size / rubric.criteria.length) * 100);
  const verdict = verdicts.find((item) => score >= item.min) ?? verdicts[verdicts.length - 1];

  const toggle = (id: string) => {
    setChecked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="eval-card" role="group" aria-labelledby={titleId}>
      <div className="eval-head">
        <span>{rubric.eyebrow}</span>
        <span className="eval-head-live">Interactive</span>
      </div>

      <div className="eval-body">
        <h2 className="eval-title" id={titleId}>
          Score the answer, <em>not the vibe.</em>
        </h2>

        <div className="eval-prompt">
          <span className="eval-label">01 / Prompt</span>
          <p>{rubric.prompt}</p>
        </div>

        <div className="eval-response">
          <span className="eval-label">02 / {rubric.responseLabel}</span>
          <p>{rubric.response}</p>
        </div>

        <div className="eval-result">
          <div className="score-ring" aria-hidden="true">
            <svg viewBox="0 0 72 72">
              <circle
                cx="36"
                cy="36"
                r={RADIUS}
                fill="none"
                stroke="var(--line)"
                strokeWidth="2.5"
              />
              <circle
                cx="36"
                cy="36"
                r={RADIUS}
                fill="none"
                stroke="var(--ink)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - score / 100)}
                transform="rotate(-90 36 36)"
                style={{ transition: "stroke-dashoffset 500ms cubic-bezier(0.16, 1, 0.3, 1)" }}
              />
            </svg>
            <span className="score-ring-value">
              {score}
              <span>/100</span>
            </span>
          </div>
          <div className="eval-verdict">
            <strong>{verdict?.label}</strong>
            <span>{verdict?.note}</span>
          </div>
        </div>

        <div>
          <span className="eval-label" id="rubric-checks-label">
            03 / Rubric
          </span>
          <div
            className="eval-checklist"
            role="group"
            aria-labelledby="rubric-checks-label"
          >
            {rubric.criteria.map((criterion) => {
              const isChecked = checked.has(criterion.id);
              return (
                <button
                  key={criterion.id}
                  type="button"
                  className="eval-check"
                  aria-pressed={isChecked}
                  onClick={() => toggle(criterion.id)}
                >
                  <span className="eval-check-box" aria-hidden="true">
                    {isChecked ? <Check size={9} strokeWidth={2.5} /> : null}
                  </span>
                  <span className="eval-check-text">
                    <strong>{criterion.label}</strong>
                    <small>{criterion.detail}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="eval-note">
          {rubric.note} {rubric.legend}
        </p>

        <p className="sr-only" role="status" aria-live="polite">
          Rubric score: {score} out of 100. {verdict?.label}.
        </p>
      </div>
    </div>
  );
}
