---
name: portfolio-review
description: Review a local portfolio demo, iOS-style task replay, scroll narrative or Three.js exhibit against its brief. Use for screenshot comparison and interaction QA, not for redesign or publishing.
---

# Portfolio review

Read the supplied brief and identify the primary user action and the constraints that must survive revision. Use the project's existing local preview and tests. Keep the review read-only apart from local build outputs and requested evidence. Do not edit source, publish, use paid services or send real requests to retry a task.

Use the available browser at 390×844 and 1440×900 CSS pixels when possible. Keep sample data, progress, camera, fonts and animation phase consistent across comparisons. Record the actual viewport. If browser access or a comparison image is missing, separate inspection from observed behavior and mark missing evidence untested.

Choose only the relevant checks.

- Photo prototype — Open a photo, scrub the comparison, open and dismiss the sheet, then return twice. Check image alignment, gesture conflicts, reduced motion and local-only content. Skip task replay checks.
- Task replay — Filter failures, open a step, retry a fixture twice rapidly, verify attempt count, then return. Check focus when a row disappears. Confirm replay labels remain visible.
- Scroll narrative — Capture start, midpoint and end. Return from end to the same midpoint and compare structural anchors. Test direct chapter navigation, skip, keyboard exit and reduced motion. Do not infer physical trackpad feel from emulation.
- Three.js exhibit — Test preset views, reset, closest allowed distance, touch escape and poster fallback. Report actual measurements with device and viewport, or mark unmeasured.
- Index — Follow each available demo, refresh a nested URL, return to the correct section, and check whether heavy models load on the index. Check whether claims match linked evidence.

Report in the user's language. Lead with the highest-impact observed problem, steps to reproduce, expected versus actual, screenshot path if captured, and a minimal proposed change. List at most three prioritized issues, passed checks and untested cases. If no issue was observed, say what was verified. Stop before making fixes.
