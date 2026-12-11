import { useState } from "react";
import { motion } from "framer-motion";
import { playSound } from "../utils/sounds";
import "./ApiSandbox.css";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const endpoints = [
  {
    id: "crm",
    method: "GET",
    path: "/api/v1/crm/pipelines/",
    title: "CRM Lead Pipeline",
    cachedLatency: "9 ms",
    dbLatency: "138 ms",
    note: "Uses PostgreSQL composite indexes + Redis key invalidation on lead status mutation.",
    payload: {
      status: "200 OK",
      engine: "Django REST Framework + PostgreSQL",
      active_deals: 142,
      conversion_rate: "34.8%",
      query_count: 2,
    },
  },
  {
    id: "auth",
    method: "POST",
    path: "/api/v1/auth/jwt/rotate/",
    title: "RBAC Token Rotation",
    cachedLatency: "14 ms",
    dbLatency: "64 ms",
    note: "HttpOnly refresh token rotation with Redis blacklist protection against replay attacks.",
    payload: {
      status: "200 OK",
      role: "ADMIN_ARCHITECT",
      permissions: ["crm.write", "analytics.read", "tenants.manage"],
      token_ttl_seconds: 900,
    },
  },
  {
    id: "ml",
    method: "GET",
    path: "/api/v1/nepse/forecast/?symbol=NABIL",
    title: "ML Market Inference",
    cachedLatency: "11 ms",
    dbLatency: "215 ms",
    note: "Pre-computed Scikit-learn feature vectors served via FastAPI/Django async worker.",
    payload: {
      status: "200 OK",
      symbol: "NABIL",
      model: "GradientBoostingRegressor_v2",
      confidence: 0.89,
      trend_signal: "BULLISH_ACCUMULATION",
    },
  },
];

export default function ApiSandbox() {
  const [selectedId, setSelectedId] = useState("crm");
  const [redisEnabled, setRedisEnabled] = useState(true);

  const current = endpoints.find((e) => e.id === selectedId) || endpoints[0];

  const handleSelect = (id) => {
    playSound("click");
    setSelectedId(id);
  };

  const handleToggleCache = () => {
    playSound("success");
    setRedisEnabled((prev) => !prev);
  };

  return (
    <section className="sandbox-section" id="architecture">
      <div className="sandbox-wrap">
        <motion.div
          className="sandbox-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div>
            <span className="section-eyebrow">Interactive Architecture</span>
            <h2>Test My Backend Thinking.</h2>
          </div>
          <p>
            Click an endpoint and toggle Redis caching to inspect how I design low-latency Django &amp; PostgreSQL APIs.
          </p>
        </motion.div>

        <motion.div
          className="sandbox-console"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
        >
          {/* Left: Endpoint Selector & Redis Switch */}
          <div className="sandbox-controls">
            <div>
              <span className="sandbox-label">1. Select API Endpoint</span>
              <div className="endpoint-list">
                {endpoints.map((ep) => (
                  <button
                    key={ep.id}
                    type="button"
                    className={`endpoint-btn ${selectedId === ep.id ? "active" : ""}`}
                    onClick={() => handleSelect(ep.id)}
                  >
                    <div className="endpoint-left">
                      <span
                        className={`http-method ${ep.method === "POST" ? "post" : ""}`}
                      >
                        {ep.method}
                      </span>
                      <span className="endpoint-path">{ep.path}</span>
                    </div>
                    <span>→</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="cache-toggle-box">
              <div className="cache-info">
                <strong>Redis In-Memory Cache</strong>
                <span>
                  {redisEnabled
                    ? "Active — serving serialized response from RAM"
                    : "Bypassed — hitting PostgreSQL directly"}
                </span>
              </div>
              <button
                type="button"
                aria-label="Toggle Redis Cache"
                className={`switch-btn ${redisEnabled ? "on" : ""}`}
                onClick={handleToggleCache}
              >
                <motion.span
                  layout
                  className="switch-knob"
                  transition={{ type: "spring", stiffness: 450, damping: 28 }}
                />
              </button>
            </div>
          </div>

          {/* Right: Live Telemetry & JSON Payload */}
          <div className="sandbox-viewer">
            <div className="viewer-telemetry">
              <span className="telemetry-pill fast">
                Latency: {redisEnabled ? current.cachedLatency : current.dbLatency}
              </span>
              <span className="telemetry-pill accent">
                Cache: {redisEnabled ? "HIT (Redis)" : "MISS (PostgreSQL)"}
              </span>
              <span className="telemetry-pill">200 OK</span>
            </div>

            <motion.pre
              key={`${selectedId}-${redisEnabled}`}
              className="json-output"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
            >
              {JSON.stringify(
                {
                  endpoint: current.path,
                  cache_status: redisEnabled ? "HIT" : "BYPASS",
                  response_time: redisEnabled
                    ? current.cachedLatency
                    : current.dbLatency,
                  data: current.payload,
                },
                null,
                2
              )}
            </motion.pre>

            <div className="arch-note">
              <strong>Architecture Note:</strong> {current.note}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}