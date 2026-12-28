import "./Toolbar.css";
import { useState } from "react";
import { widgetRegistry } from "../../widgets/widgetRegistry";
import type { WidgetType } from "../../types/widget";

type ToolbarProps = {
  onWidgetsClick?: () => void;
  onAddWidget?: (type: WidgetType) => void;
};

export default function Toolbar({ onWidgetsClick, onAddWidget }: ToolbarProps) {
  const [isWidgetMenuOpen, setIsWidgetMenuOpen] = useState(false);

  return (
    <nav className="toolbar" aria-label="Workspace controls">
      <button
        type="button"
        onClick={() => {
          setIsWidgetMenuOpen((previous) => !previous);
          onWidgetsClick?.();
        }}
      >
        Widgets
      </button>
      {isWidgetMenuOpen && (
        <div className="widget-menu">
          {widgetRegistry.map((widget) => (
            <button
              key={widget.type}
              type="button"
              onClick={() => {
                onAddWidget?.(widget.type);
                setIsWidgetMenuOpen(false);
              }}
            >
              {widget.name}
            </button>
          ))}
        </div>
      )}
      <button type="button">Environment</button>
    </nav>
  );
}
