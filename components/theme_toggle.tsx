"use client";

// Switches between dark (default) and light. Light is only ever chosen here, never taken from the OS setting.
// The inline script in app/layout.tsx applies the saved choice before the first paint.

export function ThemeToggle({ className }: { className?: string }) {
  function toggleTheme() {
    const root = document.documentElement;
    const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
    if (nextTheme === "light") root.dataset.theme = "light";
    else delete root.dataset.theme;
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {
      // Private mode or storage disabled: the switch still works for this visit.
    }
  }

  return (
    <button type="button" className={className} onClick={toggleTheme} aria-label="Switch between light and dark theme">
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x=".5" y=".5" width="19" height="19" stroke="currentColor" />
        <path d="M10 .5h9.5v19H10z" fill="currentColor" />
      </svg>
    </button>
  );
}
