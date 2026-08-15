/**
 * Client specialist detection — matches public therapist booking (profile pages).
 * Category wins; otherwise structured specialist_pricing.initial implies client specialist
 * unless explicitly better_parent.
 */
export function isChildSpecialistProfile(doctor) {
  if (!doctor) return false;
  if (doctor.specialist_category === 'specialist') return true;
  if (doctor.specialist_category === 'better_parent') return false;
  const init = doctor.specialist_pricing?.initial;
  return !!(init && typeof init === 'object');
}

export function specialistCategoryLabel(doctor) {
  if (!doctor) return '—';
  if (doctor.specialist_category === 'better_parent') return 'Better parenting';
  if (doctor.specialist_category === 'specialist') return 'Client specialist';
  if (isChildSpecialistProfile(doctor)) return 'Client specialist (from pricing data)';
  return 'Standard / unset';
}
