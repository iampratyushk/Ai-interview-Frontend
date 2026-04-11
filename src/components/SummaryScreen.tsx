import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  Cpu,
  Target,
  ShieldCheck,
  Download,
  ChevronDown,
  RefreshCw,
} from "lucide-react";

interface SummaryScreenProps {
  history: any[];
  userData: { name: string; role: string; level: string };
  onRestart: () => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({
  history,
  userData,
  onRestart,
}) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const parseScore = (score: any) => {
    if (typeof score === "number") return score;
    if (typeof score === "string") {
      const match = score.match(/(\d+)/);
      return match ? parseInt(match[1]) : 0;
    }
    return 0;
  };

  const scoreArray =
    history.length > 0 ? history.map((h) => parseScore(h.score)) : [0];

  const totalScore = scoreArray.reduce((acc, val) => acc + val, 0);
  const averageScore = (totalScore / scoreArray.length).toFixed(1);
  const numericAverage = parseFloat(averageScore);

  const getScoreHex = (score: number) => {
    if (score >= 8) return "#00fd87";
    if (score >= 5) return "#fbbf24";
    return "#ef4444";
  };

  const scoreHex = getScoreHex(numericAverage);

  return (
    <div className="summary-wrapper cp-font-body">
      {/* Background */}
      <div
        className="summary-bg-decor"
        style={{ backgroundColor: `${scoreHex}10` }}
      />

      <div className="summary-container">
        {/* Header */}
        <div className="summary-header">
          <div className="summary-badge">
            <ShieldCheck size={14} style={{ color: scoreHex }} />
            <span className="summary-badge-text cp-font-headline">
              Audit Protocol: Completed
            </span>
          </div>

          <h1 className="summary-title cp-font-headline">
            Neural{" "}
            <span style={{ color: scoreHex }}>Performance Audit</span>
          </h1>
        </div>

        {/* Score Section */}
        <div className="summary-score-section">
          {/* Role */}
          <div className="summary-stat-card align-end">
            <Target size={20} className="text-[#00fd87]" style={{ marginBottom: '0.5rem' }} />
            <span className="summary-stat-label cp-font-headline">
              Role Context
            </span>
            <span className="summary-stat-value cp-font-headline">
              {userData.role || "Operator"}
            </span>
          </div>

          {/* Score */}
          <div className="summary-orb-wrapper">
            <div
              className="summary-orb-inner"
              style={{ boxShadow: `0 0 100px 20px ${scoreHex}33` }}
            >
              <span className="summary-orb-label cp-font-headline">
                Aptitude Index
              </span>
              <div className="summary-orb-score">
                <span
                  className="summary-orb-num cp-font-headline"
                  style={{ color: scoreHex }}
                >
                  {averageScore}
                </span>
                <span className="summary-orb-den cp-font-headline">/10</span>
              </div>
            </div>
          </div>

          {/* Level */}
          <div className="summary-stat-card align-start">
            <Cpu size={20} className="text-[#a07cf7]" style={{ marginBottom: '0.5rem' }} />
            <span className="summary-stat-label cp-font-headline">
              Neural Depth
            </span>
            <span className="summary-stat-value cp-font-headline">
              {userData.level.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Accordion */}
        <div className="summary-accordion">
          {history.map((item, i) => {
            const isExpanded = expandedIndex === i;
            const itemScore = parseScore(item.score);
            const itemHex = getScoreHex(itemScore);

            return (
              <div
                key={i}
                className="summary-accordion-item"
              >
                {/* Header */}
                <button
                  onClick={() =>
                    setExpandedIndex(isExpanded ? null : i)
                  }
                  className="summary-accordion-header"
                >
                  <div className="summary-accordion-title-col">
                    <div className="summary-accordion-num cp-font-headline">
                      {(i + 1).toString().padStart(2, '0')}
                    </div>
                    <div className="summary-accordion-title-inner">
                      <h3 className="summary-accordion-title cp-font-headline">
                        {item.question}
                      </h3>
                    </div>
                  </div>

                  <div className="summary-accordion-actions">
                    <span
                      className="summary-accordion-score cp-font-headline"
                      style={{ color: itemHex }}
                    >
                      {item.score}
                    </span>
                    <div className={`summary-accordion-chevron ${isExpanded ? "is-expanded" : "is-collapsed"}`}>
                      <ChevronDown size={18} />
                    </div>
                  </div>
                </button>

                {/* Content */}
                {isExpanded && (
                  <div className="summary-accordion-content">
                    <div className="summary-content-divider" />

                    <div className="summary-eval-grid">
                      {/* Oracle Evaluation */}
                      <div className="summary-eval-card oracle group">
                        <div className="summary-eval-border-accent oracle"></div>
                        <div className="summary-eval-header oracle">
                          <CheckCircle2 size={16} className="shrink-0" />
                          <span className="summary-eval-label cp-font-headline">
                            Oracle Evaluation
                          </span>
                        </div>
                        <p className="summary-eval-text oracle">
                          "{item.feedback}"
                        </p>
                      </div>

                      {/* Technical Details */}
                      <div className="summary-eval-card tech group">
                        <div className="summary-eval-border-accent tech"></div>
                        <div className="summary-eval-header tech">
                          <Zap size={16} className="shrink-0" />
                          <span className="summary-eval-label cp-font-headline">
                            Technical Details
                          </span>
                        </div>
                        <p className="summary-eval-text tech">
                          {item.technicalDetails ||
                            "No major conceptual divergence detected. Protocol aligns with standard deviation norms."}
                        </p>
                      </div>
                    </div>

                    {/* Benchmark Response */}
                    <div className="summary-eval-card benchmark group">
                      <div className="summary-benchmark-bg"></div>
                      <div className="summary-eval-header benchmark">
                        <Cpu size={16} className="shrink-0" />
                        <span className="summary-eval-label cp-font-headline">
                          Benchmark Response
                        </span>
                      </div>
                      <p className="summary-eval-text benchmark">
                        "{item.idealAnswer}"
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="summary-bottom-nav">
          <div className="summary-bottom-left">
            <RefreshCw size={20} />
            <div>
              <h3 className="summary-bottom-title cp-font-headline">System Ready</h3>
              <p className="summary-bottom-subtitle cp-font-body">
                Initiate next simulation protocol.
              </p>
            </div>
          </div>

          <div className="summary-bottom-actions">
            <button className="btn-export cp-font-headline">
              <Download size={14} /> Export
            </button>

            <button
              onClick={onRestart}
              className="btn-restart cp-font-headline"
            >
              Restart <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryScreen;
