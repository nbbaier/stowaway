export const DEMO_PASSPHRASE = "i-hate-making-packing-lists";

// Only true when the public demo passphrase is the configured one, so a private
// passphrase is never shown.
export const isDemoMode = (): boolean =>
  process.env.STOWAWAY_PASSPHRASE === DEMO_PASSPHRASE;
