export const DEMO_PASSPHRASE = "i-hate-making-packing-lists";

export const DEMO_MAX_TRIPS = 50;
export const DEMO_MAX_ITEMS_PER_TRIP = 75;

// Only true when the public demo passphrase is the configured one, so a private
// passphrase is never shown.
export const isDemoMode = (): boolean =>
  process.env.STOWAWAY_PASSPHRASE === DEMO_PASSPHRASE;
