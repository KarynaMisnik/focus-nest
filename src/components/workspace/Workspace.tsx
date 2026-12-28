import Environment from "../environment/Environment";
import WidgetLayer from "../widget-layer/WidgetLayer";
import Toolbar from "../toolbar/Toolbar";
import { useState } from "react";
import type { ActiveWidget, WidgetType } from "../../types/widget";
import "./Workspace.css";

export default function Workspace() {
  const [activeWidgets, setActiveWidgets] = useState<ActiveWidget[]>([
    { id: "default-clock", type: "clock" },
  ]);

  function addWidget(type: WidgetType) {
    const newWidget: ActiveWidget = {
      id: crypto.randomUUID(),
      type: type,
    };
    setActiveWidgets((previous) => {
      if (previous.some((widget) => widget.type === type)) {
        return previous;
      }
      return [...previous, newWidget];
    });
  }

  function removeWidget(id: string) {
    setActiveWidgets((previous) =>
      previous.filter((widget) => widget.id !== id),
    );
  }

  return (
    <main className="workspace">
      <Environment />
      <WidgetLayer
        activeWidgets={activeWidgets}
        onRemoveWidget={removeWidget}
      />
      <Toolbar onAddWidget={addWidget} />
    </main>
  );
}
