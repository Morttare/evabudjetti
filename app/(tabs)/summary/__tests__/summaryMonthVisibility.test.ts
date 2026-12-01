jest.mock('@tamagui/lucide-icons', () => ({
	Calendar: () => null,
	ChevronDown: () => null,
}));
jest.mock('expo-router', () => ({ useRouter: jest.fn() }));
jest.mock('react-i18next', () => ({ useTranslation: jest.fn() }));
jest.mock('react-native', () => ({
	Modal: 'Modal',
	Pressable: 'Pressable',
	ScrollView: 'ScrollView',
	StyleSheet: { create: (styles: object) => styles },
}));
jest.mock('tamagui', () => ({
	Button: 'Button',
	SizableText: 'SizableText',
	View: 'View',
	XStack: 'XStack',
	YStack: 'YStack',
}));
jest.mock(
	'@/src/finance/hook/useTransactionSummaries',
	() => ({
		useTransactionSummaries: jest.fn(),
	}),
	{ virtual: true },
);

import { getVisibleSummaryMonthCount } from '../index';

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
