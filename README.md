# Shtandart Compass

A standalone static compass based on the supplied approved prototype. The target follows the supplied **fictional demonstration scenario**, not the vessel's position. This is not AIS or navigation. No server, account, analytics, coordinate transmission, or automatic schedule synchronization is used. Location is requested only after a click and kept in memory. A small set of cities is available as a manual alternative. Compass sensors are opt-in; when an absolute heading is unavailable the display remains north-up. True versus magnetic north depends on the device/browser sensor, so device calibration and platform testing remain necessary.

## Run and deploy

Serve this directory over localhost for development or HTTPS for geolocation and orientation; GitHub Pages can serve it unchanged from the repository root or a configured Pages folder. All paths are relative. No build or dependency installation is required. Do not publish until asset and data rights are established. The page supports reduced motion. Choose the language in the page; an embedding host can call `window.shtandartCompass.setLanguage('ru')` (EN, RU, FR, DE, ES; unsupported values use EN).

## Model integration

The included `schedule.json` and `routes.json` are the navigator's original source files. Their routes have no validated geometry, and the illustrative local times are not confirmed. They are retained for review and are **not automatically converted into positions**. The bundled `demo-routes.json` and `demo-timeline.json` are fictional, not checked against land, and are used by default. The corresponding `demo-data.js` embeds those JSON files so the app also works without fetching them. If the JSON changes, regenerate that file with `node build-demo-data.cjs`. Supply a separately reviewed model explicitly:

```js
window.shtandartCompass.setModel({
  routes: [{id: 'example', geometry_status: 'validated', waypoints: [
    {lat: 0, lon: 0}, {lat: 0, lon: 1}
  ]}],
  phases: [{route_id: 'example', start: '2030-01-01T00:00:00Z',
    end: '2030-01-02T00:00:00Z', from_nm: 0, to_nm: 60}]
});
```

This snippet demonstrates the interface only and is not a real route. Provide verified sea-safe waypoints, UTC or explicit-offset timestamps, and distance-along-route values in NM for each moving or stationary phase. Phase intervals are start-inclusive/end-exclusive; a stop has equal from/to values. Segment distances and interpolation use a spherical great circle. No extrapolation occurs: missing, invalid, overlapping or uncovered phases return unknown and hide the marker. In particular, this interface does not infer position between voyages or during repairs. The integrator is responsible for checking coastlines, route provenance, phase continuity, timing, current schedules, and the meaning of `validated`; the application cannot establish these facts. At antipodal segments interpolation is undefined and returns unknown. `setModel(null)` restores the fictional demonstration. `getPosition()` returns the target or null. Do not put private coordinates in model data.

For local QA, append `#simulate` to reveal the local date/time control; remove the fragment to hide it. An embedding host can call `setSimulationTime(ISOString)` or `setSimulationTime(null)` to restore current time. It affects the displayed demonstration or supplied model position. The demonstration starts at 2026-12-09 22:30 UTC (December 10 at 01:30 Moscow time); earlier times have no position. Its last stationary phase is open-ended and is a technical placeholder, not a prediction. No saved preference or simulation time is transmitted.

## Tests

Run `node test.cjs` and `node test-demo.cjs` with Node.js. The application itself requires no Node.js. Tests cover great-circle distance/bearing, normalization, zero distance, invalid coordinates, route boundaries, unknown/unvalidated and overlapping phases, dateline and antipodal behavior. Demonstration tests also cover every phase boundary, continuity, overlap and the open-ended final phase. A desktop browser smoke test covered opening and choosing Istanbul; mobile viewport inspection is a layout check, not a real phone test. Permission denial and real iOS/Android sensors have not been exercised on physical devices.

## Rights and provenance

`LICENSE` applies only to new application logic in `model.js` and `test.cjs`. The inherited HTML/CSS/SVG design and `mediterranean-portolan.png` came from the supplied designer prototype; no license, attribution or source for the background image was supplied. Their redistribution rights are unverified. Obtain the designer's permission and image provenance/license before publication, or replace the image with a properly licensed approved equivalent. `schedule.json` and `routes.json` were supplied navigator materials based on official and Telegram sources; their underlying data, demonstration scenarios and source content are not covered by MIT, and redistribution rights and source terms must be verified. No third-party packages or web fonts are bundled. See the parent project README for provenance, uncertainties and source links.
