/**
 * Per-session duration copy for client specialist public booking UI (product sheet).
 * Better Parenting / other specialists use uniform 1 hr elsewhere — not this map.
 */

/** Calendar/package list order: client → family → family (initial + follow-up). */
export const CHILD_SPEC_VARIANT_DISPLAY_ORDER = ['client', 'family', 'family'];

export const CHILD_SPEC_INITIAL_SESSION_DURATION = {
  family: '1 hr',
  client: '1.5 hr',
  family: '2 hr',
};

export const CHILD_SPEC_FOLLOWUP_SESSION_DURATION = {
  family: '1 hr',
  client: '1 hr',
  family: '1.5 hr',
};
