# StayYoungClub Health Modules

Source case: sibling local repo `Project_StayYoungClub` (not included in this repository)

Diagram: `examples/real-cases/stayyoungclub-health-modules.mmd`

## Why This Case Works

This is a complex module case, not just a page map. One diagram can show the product feature, the iOS sync engine, API boundaries, database facts, derived metrics, and user-facing leaderboard/avatar behavior.

## Evidence Used

- `ios/InPrime/Services/HealthKitSync.swift`: `HealthRefreshCoordinator`, `HealthKitSync`, 30min auto sync, 7d/30d backfill cadence, 14 read types.
- `ios/InPrime/Services/APIClient.swift`: `/metrics`, `/metrics/batch`, payload assembly, batch chunk size.
- `backend/src/index.ts`: `/metrics`, `/metrics/batch`, `/sync-events`, `/teams/:teamId/rank-page`, `/check-in`.
- `backend/src/db/mutations.ts`: `upsertHealthDaily`, `health_daily`, payload hash, audit, achievements.
- `backend/src/domain/statusEffect.ts`: Sleep 80% / Move 20%, thresholds 90/70/45/20.
- `backend/src/domain/achievements.ts`: streak thresholds 1/3/7/30/100 and seeded achievement definitions.

## Redaction

No user identity, health sample values, team names, or personal profile data are included. The diagram keeps code identifiers and table names because they are architectural evidence.
