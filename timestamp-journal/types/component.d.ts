// Source-only native DOM selector contract. No runtime exports.
export type ComponentSlug = "timestamp-journal";
export type NativeControlId = "date" | "note" | "save" | "search" | "export";
export type ModelOutputId = "list" | "summary" | "status";
export type NativeControlSelector = "#date" | "#note" | "#save" | "#search" | "#export";
export type ModelOutputSelector = "#list" | "#summary" | "#status";
export type CustomEventName = never;
