const fs = require('node:fs');
const path = require('node:path');
const read = name => JSON.parse(fs.readFileSync(path.join(__dirname, name), 'utf8'));
const data = { routes: read('demo-routes.json').routes, phases: read('demo-timeline.json').phases };
fs.writeFileSync(path.join(__dirname, 'demo-data.js'), '// Generated from the supplied fictional demonstration JSON files.\nwindow.SHTANDART_DEMO = ' + JSON.stringify(data) + ';\n');
