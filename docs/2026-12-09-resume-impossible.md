# Do not revive impossible requests on resume

Working base: `e5e366fae498dc5b9683d2e5191b2bddd335ecdb` on `companion`. An explicit resume already prioritizes an eligible older player task. If none existed, two final branches could nonetheless relaunch a request marked impossible: the current blocked request, or a suspended one after the current task finished. This also applied to older saves identified by the existing impossible-error recognizer.

The fallback now keeps a completed task complete, or returns no resumable work for a current impossible request. A normal blocked task and the maintenance-only path are unchanged. Two focused checks reproduced the issue; three pass after the fix. No gameplay, local full build, or provider calls. Verify normal Mac and Pi CI for the exact commit.
