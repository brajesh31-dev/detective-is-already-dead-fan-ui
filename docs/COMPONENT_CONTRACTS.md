# Component contracts

component.json uses schemaVersion 1 and contains id, title, category, description, entrypoint, script, stylesheet, artwork, example, scenario, controls, modelSelectors, runtimeDependencies, networkAccess and dataScope. Each control entry lists its observed HTML element and ID, label where present, type, initial value, constraints and options. The static verifier confirms IDs exist in the standalone HTML and all declared files are present.

For embedding, open the component example.html. For programmatic browser tests, import test.cjs and call its run(page, downloadFile) function after the standalone page is loaded. The helper records actual browser downloads. The output summary is #summary; #status provides local feedback for operations with validation. The modelSelectors list named live regions.

Do not treat internal DOM IDs as a remotely accessible API. State is local and browser-only.
