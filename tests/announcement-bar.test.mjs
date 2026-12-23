import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const load = createRequire(import.meta.url);
load.extensions[".tsx"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  });
  module._compile(output.outputText, filename);
};
const { AnnouncementBar } = load("../src/app/announcement-bar.tsx");
const render = (announcement) => renderToStaticMarkup(React.createElement(AnnouncementBar, { announcement }));

test("announcement requires an enabled setting and non-empty message", () => {
  assert.equal(render(undefined), "");
  assert.equal(render({ enabled: false, message: "Ilmoitus" }), "");
  assert.equal(render({ message: "Ilmoitus" }), "");
  assert.equal(render({ enabled: true, message: " \n " }), "");
});

test("enabled announcement displays the message safely", () => {
  const html = render({ enabled: true, message: "Lomalla\n<huomio>" });
  assert.match(html, /aria-label="Ilmoitus"/);
  assert.match(html, /Lomalla\n&lt;huomio&gt;/);
});
