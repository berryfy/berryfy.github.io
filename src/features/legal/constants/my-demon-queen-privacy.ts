export const myDemonQueenPrivacy = {
  appName: "My Demon Queen",
  effectiveDate: "2026-12-16",
} as const;

export const myDemonQueenPrivacyKo = {
  ...myDemonQueenPrivacy,
  appName: "우리 집 마왕님",
} as const;

export const myDemonQueenPrivacyJa = {
  ...myDemonQueenPrivacy,
  appName: "うちの魔王様",
} as const;
