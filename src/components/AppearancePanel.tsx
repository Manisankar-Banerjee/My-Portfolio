"use client";

import { useEffect, useState } from "react";
import { RotateCcw, Settings2, X } from "lucide-react";

type AppearancePreferences = {
  accent: string;
  intensity: number;
  mode: "deep" | "midnight" | "contrast" | "minimal";
  motion: "full" | "reduced" | "off";
  particles: boolean;
  cursor: boolean;
};

const accents = [
  ["Cyber Cyan", "#35D9F5"],
  ["Electric Violet", "#A78BFA"],
  ["Signal Orange", "#FF925C"],
  ["Neon Lime", "#B8F36B"],
] as const;

const defaults: AppearancePreferences = {
  accent: "#35D9F5",
  intensity: 65,
  mode: "deep",
  motion: "full",
  particles: true,
  cursor: true,
};

export default function AppearancePanel() {
  const [open, setOpen] = useState(false);
  const [preferences, setPreferences] =
    useState<AppearancePreferences>(() => {
      if (typeof window === "undefined") return defaults;
      const saved = window.localStorage.getItem("portfolio-appearance");
      if (!saved) return defaults;
      try {
        return {
          ...defaults,
          ...(JSON.parse(saved) as Partial<AppearancePreferences>),
        };
      } catch {
        return defaults;
      }
    });

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", preferences.accent);
    root.style.setProperty("--cyan", preferences.accent);
    root.style.setProperty("--intensity", (preferences.intensity / 100).toString());
    root.dataset.appearance = preferences.mode;
    root.dataset.motion = preferences.motion;
    root.dataset.particles = preferences.particles ? "on" : "off";
    root.dataset.cursor = preferences.cursor ? "on" : "off";
    window.localStorage.setItem("portfolio-appearance", JSON.stringify(preferences));
  }, [preferences]);

  function updatePreferences(patch: Partial<AppearancePreferences>) {
    setPreferences((current) => ({ ...current, ...patch }));
  }

  function resetAppearance() {
    setPreferences(defaults);
  }

  return (
    <>
      <button
        aria-controls="appearance-panel"
        aria-expanded={open}
        aria-label="Open appearance settings"
        className="appearance-trigger"
        onClick={() => setOpen(true)}
        type="button"
      >
        <Settings2 size={18} />
      </button>
      {open && (
        <aside
          aria-label="Appearance settings"
          className="appearance-panel"
          id="appearance-panel"
          role="dialog"
        >
          <div className="appearance-panel-heading">
            <div>
              <p className="micro-label">GLOBAL APPEARANCE</p>
              <h2>Interface settings</h2>
            </div>
            <button
              aria-label="Close appearance settings"
              className="appearance-close"
              onClick={() => setOpen(false)}
              type="button"
            >
              <X size={17} />
            </button>
          </div>

          <fieldset>
            <legend>Accent color</legend>
            <div className="accent-options">
              {accents.map(([label, color]) => (
                <button
                  aria-label={label}
                  aria-pressed={preferences.accent === color}
                  className="accent-swatch"
                  key={color}
                  onClick={() => updatePreferences({ accent: color })}
                  style={{ "--swatch": color } as React.CSSProperties}
                  type="button"
                />
              ))}
              <label className="custom-accent" title="Custom color">
                <span>Custom</span>
                <input
                  aria-label="Custom accent color"
                  onChange={(event) =>
                    updatePreferences({ accent: event.target.value })
                  }
                  type="color"
                  value={preferences.accent}
                />
              </label>
            </div>
          </fieldset>

          <label className="range-control">
            <span>
              Visual intensity <strong>{preferences.intensity}%</strong>
            </span>
            <input
              max="100"
              min="0"
              onChange={(event) =>
                updatePreferences({ intensity: Number(event.target.value) })
              }
              type="range"
              value={preferences.intensity}
            />
          </label>

          <fieldset>
            <legend>Appearance mode</legend>
            <div className="segmented-options">
              {[
                ["deep", "Deep Dark"],
                ["midnight", "Midnight"],
                ["contrast", "High Contrast"],
                ["minimal", "Minimal"],
              ].map(([value, label]) => (
                <button
                  aria-pressed={preferences.mode === value}
                  key={value}
                  onClick={() =>
                    updatePreferences({
                      mode: value as AppearancePreferences["mode"],
                    })
                  }
                  type="button"
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Motion</legend>
            <div className="segmented-options">
              {[
                ["full", "Full"],
                ["reduced", "Reduced"],
                ["off", "Off"],
              ].map(([value, label]) => (
                <button
                  aria-pressed={preferences.motion === value}
                  key={value}
                  onClick={() =>
                    updatePreferences({
                      motion: value as AppearancePreferences["motion"],
                    })
                  }
                  type="button"
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="toggle-list">
            <label>
              <span>Background particles</span>
              <input
                checked={preferences.particles}
                onChange={(event) =>
                  updatePreferences({ particles: event.target.checked })
                }
                type="checkbox"
              />
            </label>
            <label>
              <span>Cursor lighting</span>
              <input
                checked={preferences.cursor}
                onChange={(event) =>
                  updatePreferences({ cursor: event.target.checked })
                }
                type="checkbox"
              />
            </label>
          </div>

          <button
            className="appearance-reset"
            onClick={resetAppearance}
            type="button"
          >
            <RotateCcw size={15} /> Reset appearance
          </button>
        </aside>
      )}
    </>
  );
}
