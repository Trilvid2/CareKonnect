/**
 * Real numbers only. The product document says no invented figures:
 * leave a value as null until it is true, and the page hides it.
 */
export const site = {
  name: 'CareConnect',
  /** Number of approved caregivers. Set when real, otherwise null. */
  approvedCaregivers: null as number | null,
  /** Cities shown as live. Confirm with the team before changing. */
  liveCities: [] as string[],
  careTypes: ['Elderly care', 'After surgery', 'Newborn care', 'Daily nursing'] as const,
};
export type CareType = (typeof site.careTypes)[number];