import type { WidgetDefinition } from "../types/widget";

export const widgetRegistry: WidgetDefinition[] = [
    {type: "clock",
        name: "Clock",
    },
    {type: "todo",
        name: "To-Do List",
    },
    {type: "pomodoro",
        name: "Pomodoro",
    },
    {type: "radio",
        name: "Radio",
    },
];