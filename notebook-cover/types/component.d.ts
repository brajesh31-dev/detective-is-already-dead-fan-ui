// Source-only native DOM selector contract. No runtime exports.
export type ComponentSlug = "notebook-cover";
export type NativeControlId = "title" | "spine" | "motif";
export type ModelOutputId = "cover" | "title-out" | "summary" | "status";
export type NativeControlSelector = "#title" | "#spine" | "#motif";
export type ModelOutputSelector = "#cover" | "#title-out" | "#summary" | "#status";
export type CustomEventName = never;
