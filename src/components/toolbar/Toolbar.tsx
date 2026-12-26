import "./Toolbar.css";

type ToolbarProps = {
  onWidgetsClick?: () => void;
};

export default function Toolbar({ onWidgetsClick }: ToolbarProps) {
  return (
    <nav className="toolbar" aria-label="Workspace controls">
      <button type="button" onClick={onWidgetsClick}>
        Widgets
      </button>
      <button type="button">Environment</button>
    </nav>
  );
}
