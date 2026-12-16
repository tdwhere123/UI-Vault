// UI Vault preview entry for the upstream WebGL Fluid Simulation (script.js and dat.gui.min.js are unchanged upstream files).
// The upstream page loads Google Analytics, which defines ga(); the sandboxed preview has no network, so a no-op stands in.
window.ga = window.ga || function () {};
window.dat = require('./dat.gui.min.js');
require('./script.js');

