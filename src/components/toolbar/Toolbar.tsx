import "./Toolbar.css";

export default function Toolbar() {
  return (
    <nav className="toolbar" aria-label="Workspace controls">
      <button type="button">Widgets</button>
      <button type="button">Environment</button>
    </nav>
  );
}
