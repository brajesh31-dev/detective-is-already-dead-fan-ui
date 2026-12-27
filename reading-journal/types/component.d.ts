// Source-only native DOM selector contract. No runtime exports.
export type ComponentSlug = "reading-journal";
export type NativeControlId = "date" | "note" | "save" | "search" | "export";
export type ModelOutputId = "list" | "summary" | "status";
export type NativeControlSelector = "#date" | "#note" | "#save" | "#search" | "#export";
export type ModelOutputSelector = "#list" | "#summary" | "#status";
export type CustomEventName = never;
