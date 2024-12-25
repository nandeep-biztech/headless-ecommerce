interface CategoryProps {
  shape?: "square" | "round" | "";
  showCount?: boolean;
  showTitle?: boolean;
}

const categoryProps: CategoryProps = {
  shape: "round",
  showCount: true,
  showTitle: true,
};

export type { CategoryProps };
export default categoryProps;
