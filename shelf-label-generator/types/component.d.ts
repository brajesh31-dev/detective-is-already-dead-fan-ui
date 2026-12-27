// Source-only native DOM selector contract. No runtime exports.
export type ComponentSlug = "shelf-label-generator";
export type NativeControlId = "prefix" | "start" | "count";
export type ModelOutputId = "labels" | "summary" | "status";
export type NativeControlSelector = "#prefix" | "#start" | "#count";
export type ModelOutputSelector = "#labels" | "#summary" | "#status";
export type CustomEventName = never;
