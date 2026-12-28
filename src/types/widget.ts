export type WidgetType = "clock" | "todo" | "pomodoro" | "radio";

export interface WidgetDefinition {
    type: WidgetType;
    name: string;
}

export interface ActiveWidget{
    id: string;
    type: WidgetType;
}