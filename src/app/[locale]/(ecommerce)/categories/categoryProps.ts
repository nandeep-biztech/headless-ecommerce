interface CategoryProps {
  shape?: "square" | "round" | "";
  width?: number;
  showCount?: boolean;
  showTitle?: boolean;
}

const categoryProps: CategoryProps = {
  shape: "round",
  width: 200,
  showCount: true,
  showTitle: true,
};

export type { CategoryProps };
export default categoryProps;
