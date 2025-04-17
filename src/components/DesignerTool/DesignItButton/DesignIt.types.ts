export interface DesignItProps {
  hiddenFieldValues: hiddenFieldValues,
  localization: {
    buttonTitle: string;
  },
  designerLink: string;
  cardTheme: Theme;
}

export type Theme = "default" | "icon";
export interface hiddenFieldValues {
  [key: string]: string;
}