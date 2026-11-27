import { getVisibleSummaryMonthCount } from '../summaryMonthVisibility';

describe('getVisibleSummaryMonthCount', () => {
	it('shows months through the current month in the current year', () => {
		expect(getVisibleSummaryMonthCount(2026, 2026, 10)).toBe(11);
	});

	it('shows only January when the current year has just started', () => {
		expect(getVisibleSummaryMonthCount(2027, 2027, 0)).toBe(1);
	});

	it('shows all months for a previous year', () => {
		expect(getVisibleSummaryMonthCount(2025, 2026, 10)).toBe(12);
	});
});
