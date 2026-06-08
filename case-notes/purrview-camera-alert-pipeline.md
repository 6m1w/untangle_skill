# PurrView Camera-To-Alert Pipeline

Source case: sibling local repo `project_purrview` (not included in this repository)

Diagram: `examples/real-cases/purrview-camera-alert-pipeline.mmd`

## Why This Case Works

This is a complete feature case: raw camera input becomes a motion-gated AI analysis, then a session state machine, database writes, image storage, notification, and dashboard views.

## Evidence Used

- `apps/worker/src/main.py`: `run()` hot path, `_handle_completed()`, duration filter under 1s, storage/notification ordering.
- `apps/worker/src/capture.py`: 1280x720 capture, `READ_TIMEOUT=30`, first frame timeout 90s, reconnect 5s.
- `apps/worker/src/collect.py`: frame diff, gray threshold 25, `countNonZero()`.
- `apps/worker/src/config.py`: default `motion_threshold=500`, `motion_cooldown=30`, `idle_timeout=60`, Gemini model.
- `apps/worker/src/analyzer.py`: `CatAnalyzer`, `IdentifyResult`, `temperature=0.1`, JSON schema response.
- `apps/worker/src/tracker.py`: per-cat `SessionTracker`, eating/drinking/present behavior, idle completion.
- `apps/worker/src/storage.py`: `purrview_feeding_events`, `purrview_frames`, `purrview-frames`.
- `apps/worker/src/notifier.py`: Lark card delivery.
- `apps/web/src/lib/queries.ts` and dashboard pages: user-facing timeline and stats.

## Redaction

The diagram does not expose RTMP URLs, webhook URLs, frame URLs, image content, or concrete subject names. It keeps thresholds, table names, and function names because they are needed to understand the pipeline.
