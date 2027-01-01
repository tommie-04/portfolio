---
name: agent-island
description: Build or adapt an interactive 3D visualization of multi-agent work with a shared task timeline, inspectable handoffs, optional model integration and replay. Use for spatial agent demos, miniature workspaces and agent activity viewers.
---

# Agent Island

Build a runnable browser demo that makes a user's workflow legible as a small 3D workspace. Unless the user asks for production integration, keep the default experience standalone: labeled preset tasks, a local run log, optional model access, and replay that makes no network calls.

## Deliver

- A working page with an overview camera, a task timeline, inspectable roles and handoffs, and a Trace view.
- Example runs that cover one linear request and one branching request whose parallel work rejoins.
- A short README with run and build commands, supported interactions, real versus simulated behavior, and known limits.
- Source and a reproducible verification path. The default experience must not require a private API key.

## Start from the user's workflow

Read the supplied project, brief and assets first and keep the existing stack. Ask only for missing details that change the architecture, such as the target workflow, whether real model calls are in scope, or the deployment target. If those details are not supplied, start from a standalone browser demo with labeled preset tasks.

Choose a question whose answer changes the work graph. For example, compare a route request with the same route plus a budget. Use the extra cost calculation to demonstrate where a parallel branch joins the itinerary.

## Model one run

Keep one ordered event log for both the scene and Trace. Each event needs a stable ID, actor, action label, start, optional finish, status, upstream IDs and safe input/output summaries. Separate the run clock from idle animation time. Distinguish queued work, execution, cancellation and missing observations. Never infer successful completion from elapsed animation time.

For a local demo, label preset tasks and reveal their scheduled events as the clock advances. For a real integration, append events on actual dispatch and completion. Use a common monotonic time origin. Preserve chronological event IDs separately from the planner's task indices when parallel branches finish out of order.

If generating a plan, bound the fan-out and validate roles and dependency IDs before execution. Only launch ready nodes. Pass each node its upstream outputs and join results before synthesis. Treat model text as untrusted data. Render as text and keep credentials out of traces, exported files and build output. Abort outstanding calls when the run is cancelled. Surface failures and let the visitor retry deliberately.

## Make collaboration readable

Use an overview camera and give each role a consistent silhouette, position and action. Keep work surfaces visible from above. Fade occluding geometry on zoom. Separate walking paths from props, anchor labels to moving characters and avoid overlapping controls on narrow screens. Batch static scenery, instance repeated plants and limit pixel density.

Show independent work at the same time. Use a courier, envelope or visible handoff only for actual dependency edges. When no task is active, use quiet gestures or short visits that create no task events. Let users inspect a role without taking them into a character camera.

## Verify the experience

- Start idle, run a simple request, then run the more complex variant. Verify both views agree on the extra branch and its join.
- Check that unfinished output stays hidden. Let the clock run past completion. Replay the saved log and verify the network request count stays unchanged.
- Test a malformed plan, cancellation, a rate limit and a question containing HTML. Confirm the next run starts clean.
- Verify an overhead view, a zoomed work area and a narrow touch viewport. Test the built site under a nested URL when it will share a Pages site.

## Reference

For a starting implementation when available, see [the source project](https://github.com/tommie-04/portfolio/tree/main/projects/agent-island) and [the live island](https://tommie-04.github.io/portfolio/agent-island/). From the project directory, run `npm ci`, `node --test`, then `npm run build`; report failures and untested cases rather than treating the build as proof of the experience.
