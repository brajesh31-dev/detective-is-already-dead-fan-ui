// Source-only native DOM selector contract. No runtime exports.
export type ComponentSlug = "missing-symbol";
export type NativeControlId = "answer" | "check" | "next";
export type ModelOutputId = "sequence" | "summary" | "status";
export type NativeControlSelector = "#answer" | "#check" | "#next";
export type ModelOutputSelector = "#sequence" | "#summary" | "#status";
export type CustomEventName = never;
