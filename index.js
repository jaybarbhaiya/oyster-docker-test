(async () => {
  try {
    const oyster = require("@sap/oyster-runtime");

    const ext = new oyster.ExtensionBuilder()
      .wasmFromFile("extension.wasm")
      .withoutLimits()
      .build();

    const result = await ext.callExit("echo", "Hello, World!");
    console.log(result);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();
