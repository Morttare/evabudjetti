export function getVisibleSummaryMonthCount(
	selectedYear: number,
	currentYear: number,
	currentMonth: number,
): number {
	if (selectedYear < currentYear) {
		return 12;
	}

	if (selectedYear > currentYear) {
		return 0;
	}

	return currentMonth + 1;
}
