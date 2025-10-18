import React, { useEffect, useState } from 'react';
import './App.css';

const GRID_WIDTH = 30;
const GRID_HEIGHT = 30;

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [cellSize, setCellSize] = useState(40);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div className={`app-wrapper ${collapsed ? 'is-collapsed' : 'is-expanded'}`}>
      {!collapsed ? (
        <div className="toolbar expanded">
          <div className="toolbar-content">
            <div className="toolbar-section">
              {/* Settings button opens bottom sheet */}
              <button
                className="toolbar-btn"
                onClick={() => setSettingsOpen(true)}
              >
                Settings ▾
              </button>

              <button className="toolbar-btn">Click Me</button>

              <button
                className="toolbar-btn"
                onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}
              >
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              </button>
            </div>
          </div>

          <button
            className="collapse-btn"
            onClick={() => setCollapsed(true)}
            title="Collapse"
            aria-label="Collapse toolbar"
          >
            ⇧
          </button>
        </div>
      ) : (
        <button
          className="toolbar bubble"
          onClick={() => setCollapsed(false)}
          title="Open toolbar"
          aria-label="Open toolbar"
        >
          ☰
        </button>
      )}

      {/* Bottom-sheet Settings (always visible when open) */}
      {settingsOpen && (
        <>
          <div
            className="sheet-backdrop"
            onClick={() => setSettingsOpen(false)}
            aria-hidden="true"
          />
          <div className="sheet" role="dialog" aria-modal="true" aria-label="Settings">
            <div className="sheet-header">
              <strong>Settings</strong>
              <button className="sheet-close" onClick={() => setSettingsOpen(false)} aria-label="Close">✕</button>
            </div>

            <div className="sheet-body">
              <div className="row">
                <label>Cell Size</label>
                <span className="value">{cellSize}px</span>
              </div>
              <input
                type="range"
                min="20"
                max="80"
                step="2"
                value={cellSize}
                onChange={(e) => setCellSize(Number(e.target.value))}
              />
              <p className="hint">Adjusts the board’s cell size.</p>
            </div>
          </div>
        </>
      )}

      {/* Board */}
      <div className="container">
        <div className="viewport">
          <div
            className="board"
            style={{ ['--cell' as any]: `${cellSize}px` }}
          >
            {[...Array(GRID_WIDTH * GRID_HEIGHT)].map((_, i) => (
              <div key={i} className="cell" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}