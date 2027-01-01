self.onmessage = async ({ data }) => {
  try {
    const indexURL = new URL("./pyodide/", self.location.href).href;
    importScripts(indexURL + "pyodide.js");
    const py = await self.loadPyodide({ indexURL });
    py.globals.set("payload", JSON.stringify(data));
    self.postMessage("ready");
    self.postMessage(
      JSON.parse(py.runPython(data.script + "\nevaluate(payload)")),
    );
  } catch (e) {
    self.postMessage({
      system: true,
      message:
        "Не удалось запустить Python. Проверь локальные файлы Pyodide и обнови страницу. " +
        String(e).slice(0, 160),
    });
  }
};
