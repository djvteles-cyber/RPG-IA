/* Original script id: alterion-browser-smoke-loader */
if (new URLSearchParams(location.search).get("alterion-test") === "1") {
  const testScript = document.createElement("script");
  testScript.src = "/tests/browser-smoke.js";
  document.head.appendChild(testScript);
}
