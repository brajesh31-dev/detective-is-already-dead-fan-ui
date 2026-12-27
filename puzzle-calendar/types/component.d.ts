// Source-only native DOM selector contract. No runtime exports.
export type ComponentSlug = "puzzle-calendar";
export type NativeControlId = "activity" | "start" | "end" | "add";
export type ModelOutputId = "sessions" | "summary" | "status";
export type NativeControlSelector = "#activity" | "#start" | "#end" | "#add";
export type ModelOutputSelector = "#sessions" | "#summary" | "#status";
export type CustomEventName = never;
