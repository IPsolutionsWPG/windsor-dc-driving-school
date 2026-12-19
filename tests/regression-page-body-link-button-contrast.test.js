// Regression: `.page-body a{color:var(--blue)}` (specificity 0-1-1) overrode
// `.btn-blue{color:white}` (0-1-0), making subpage "Text to book" labels
// blue-on-blue invisible (found live 2026-12-19). The page-body link colour
// must exclude buttons.
const fs = require("fs"), assert = require("assert");
const css = fs.readFileSync(__dirname + "/../assets/css/styles.css", "utf8");
assert.ok(!/\.page-body a\{color/.test(css), "bare .page-body a{color rule must not return");
assert.ok(css.includes(".page-body a:not(.btn){color:var(--blue,#2563eb)}"), "page-body link colour must exclude .btn");
assert.ok(/\.btn-blue\{[^}]*color:white/.test(css), ".btn-blue keeps white text");
console.log("PASS regression-page-body-link-button-contrast");
