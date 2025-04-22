export interface DesignItProps {
  localization: {
    buttonTitle: string;
  },
  cardTheme: Theme;
  handleClick: (event: React.MouseEvent<HTMLButtonElement> | React.FormEvent<HTMLButtonElement>) => void;
}

export type Theme = "default" | "icon";
