# For any coding agent working on Riftloom

0. Work on the branch `dev`, in `src`. `main` only hosts the finished game: never edit or patch files there.
1. Read `CLAUDE.md` (set-up, checks, release, the owner's design rules). It is for every agent, whatever its name.
2. Read `NOTES.md`, at least the sections on what you will touch.
3. **If the task is a new league, `LEAGUES.md` is binding.** A league is large: about 7 new files, 31 or more changed ones and 400 lines of patch notes. It is not finished until `node scripts/depth.mjs <state before the league>` and the checks pass, and you have shown the output of both. Do not stop earlier and call it done. If you run out of room, say exactly which rows of the plan are open.
4. Never write "implemented" about something you have not seen work in a test or a picture.
5. Do not push or publish unless the owner says so.
