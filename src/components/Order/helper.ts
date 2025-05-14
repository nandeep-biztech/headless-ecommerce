export const getStartEndDate = (selectedFilter: string) => {
  const today = new Date();
  const dateAdjustment: Record<string, () => Date> = {
    LAST_7_DAYS: () => new Date(Date.now() - 7 * 86_400_000),
    LAST_30_DAYS: () => new Date(Date.now() - 30 * 86_400_000),
    LAST_MONTH: () => new Date(new Date().setMonth(today.getMonth() - 2)),
    LAST_3_MONTHS: () => new Date(new Date().setMonth(today.getMonth() - 3)),
    LAST_6_MONTHS: () => new Date(new Date().setMonth(today.getMonth() - 6)),
    LAST_1_YEAR: () =>
      new Date(new Date().setFullYear(today.getFullYear() - 1)),
  };

  const startDate = dateAdjustment[selectedFilter]?.();
  if (!startDate) return null;

  return {
    startDate: startDate.toISOString().slice(0, 10),
    endDate: today.toISOString().slice(0, 10),
  };
};
