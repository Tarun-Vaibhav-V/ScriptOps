import { useState } from 'react';

const API = 'http://localhost:8000/api/v1';

export default function InsightsPanel({ analysis, selectedScene }) {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState(''); // 'overall' | 'scene'

  const fetchOverall = async () => {
    setLoading(true);
    setMode('overall');
    try {
      const res = await fetch(`${API}/insights`);
      const data = await res.json();
      setInsights(data);
    } catch (e) {
      setInsights({ error: e.message });
    } finally {
      setLoading(false);
    }
  };

  const fetchScene = async () => {
    if (!selectedScene) return;
    setLoading(true);
    setMode('scene');
    try {
      const res = await fetch(`${API}/insights/${selectedScene}`);
      const data = await res.json();
      setInsights(data);
    } catch (e) {
      setInsights({ error: e.message });
    } finally {
      setLoading(false);
    }
  };

  if (!analysis) return null;

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button className="insights-btn" onClick={fetchOverall} disabled={loading}>
          🎬 Overall Insights
        </button>
        <button className="insights-btn" onClick={fetchScene} disabled={loading || !selectedScene}>
          🎯 Scene {selectedScene || '—'} Insights
        </button>
      </div>

      {loading && (
        <div className="loading-spinner">
          <div className="spinner" /> Generating AI insights...
        </div>
      )}

      {!loading && insights && !insights.error && mode === 'overall' && (
        <div className="insights-content">
          {insights.executive_summary && (
            <div className="insight-item">
              <h4>📋 Executive Summary</h4>
              <p>{insights.executive_summary}</p>
            </div>
          )}
          {insights.key_concerns && (
            <div className="insight-item warning">
              <h4>⚠️ Key Concerns</h4>
              <ul>{insights.key_concerns.map((c, i) => <li key={i}>{c}</li>)}</ul>
            </div>
          )}
          {insights.recommendations && (
            <div className="insight-item success">
              <h4>💡 Recommendations</h4>
              <ul>{insights.recommendations.map((r, i) => <li key={i}>{r}</li>)}</ul>
            </div>
          )}
          {insights.suggested_shoot_order && (
            <div className="insight-item">
              <h4>📅 Shooting Order</h4>
              <p>{insights.suggested_shoot_order}</p>
            </div>
          )}
        </div>
      )}

      {!loading && insights && !insights.error && mode === 'scene' && (
        <div className="insights-content">
          {insights.summary && (
            <div className="insight-item">
              <h4>📋 Summary</h4>
              <p>{insights.summary}</p>
            </div>
          )}
          {insights.top_risks && (
            <div className="insight-item danger">
              <h4>🚨 Top Risks</h4>
              <ul>
                {insights.top_risks.map((r, i) => (
                  <li key={i}><strong>{r.risk}</strong> — {r.mitigation}</li>
                ))}
              </ul>
            </div>
          )}
          {insights.cost_optimizations && (
            <div className="insight-item success">
              <h4>💰 Cost Optimizations</h4>
              <ul>{insights.cost_optimizations.map((c, i) => <li key={i}>{c}</li>)}</ul>
            </div>
          )}
          {insights.difficulty && (
            <div className="insight-item">
              <h4>📊 Difficulty: {insights.difficulty}</h4>
              <p>Estimated shooting days: {insights.shooting_days_estimate || '—'}</p>
            </div>
          )}
        </div>
      )}

      {!loading && insights?.error && (
        <div className="insight-item danger">
          <h4>Error</h4>
          <p>{insights.error}</p>
        </div>
      )}
    </div>
  );
}
