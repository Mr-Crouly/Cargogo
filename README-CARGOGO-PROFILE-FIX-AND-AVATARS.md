# CARGOGO: Carrier profiles and profile photos update

## What changed
- Carrier directory now receives `avatar_url` and displays a profile photo beside the carrier name; if no photo exists, initials are shown.
- Carrier photos fail gracefully: if the image can't load, the directory card falls back to initials.
- Completed cargo count is calculated from completed `cargos` assigned to that carrier through an accepted response, rather than from the separate `trips` table.
- Vehicle counts and vehicle lists support both current `vehicles.user_id` and legacy `vehicles.carrier_id` storage (when the old column exists).
- Profile upload endpoint and cabinet photo picker were already present in this archive; they remain in place. Upload validation is JPEG/PNG/WebP, maximum 2 MB.
- Recent review query and review display remain enabled.

## Installation
1. Stop the Node server.
2. Back up your project folder and database.
3. Extract this ZIP and replace the project's files with the included `Cargogo/cargogo` folder contents.
4. Preserve your own `.env` file separately; it is intentionally not included in this archive.
5. From the project folder run `npm install` if dependencies are missing, then `npm start`.
6. Open the site and hard-refresh with `Ctrl + Shift + R`.
7. Log in as a carrier, upload/change your profile photo in the cabinet using the pencil icon next to the avatar, then check the carrier directory from a client account.

## Validation
`node --check server.js` and `node --check public/cabinet.js` passed.
No live PostgreSQL or browser end-to-end test was run in this environment. Please verify the carrier directory with real database records after installing.
