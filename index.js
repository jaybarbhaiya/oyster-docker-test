(async () => {
  try {
    const oyster = require("@sap/oyster-runtime");
    const sdk = require("@sap/oyster-sdk-js");

    const wasm = await sdk.compileFromFile("extension.js");

    const ext = new oyster.ExtensionBuilder()
      .wasmFromBuffer(wasm)
      .withoutLimits()
      .build();

    const result = await ext.callExit("echo", "Hello, World!");
    console.log(result);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();
