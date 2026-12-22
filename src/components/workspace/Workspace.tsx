import Environment from "../environment/Environment";
import WidgetLayer from "../widget-layer/WidgetLayer";
import Toolbar from "../toolbar/Toolbar";
import "./Workspace.css";

export default function Workspace() {
  return (
    <main className="workspace">
      <Environment />
      <WidgetLayer />
      <Toolbar />
    </main>
  );
}
