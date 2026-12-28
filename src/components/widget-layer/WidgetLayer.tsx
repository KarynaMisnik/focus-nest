import "./WidgetLayer.css";
import type { ActiveWidget } from "../../types/widget";
import { widgetRegistry } from "../../widgets/widgetRegistry";

type WidgetLayerProps = {
  activeWidgets: ActiveWidget[];
  onRemoveWidget: (id: string) => void;
};

export default function WidgetLayer({
  activeWidgets,
  onRemoveWidget,
}: WidgetLayerProps) {
  return (
    <div className="widget-layer">
      {activeWidgets.map((widget) => (
        <div key={widget.id} className="widget-placeholder">
          {
            widgetRegistry.find((definition) => definition.type === widget.type)
              ?.name
          }
          <button
            type="button"
            aria-label="Remove widget"
            onClick={() => onRemoveWidget(widget.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
