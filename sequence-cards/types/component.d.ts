// Source-only native DOM selector contract. No runtime exports.
export type ComponentSlug = "sequence-cards";
export type NativeControlId = "card" | "append" | "remove" | "export";
export type ModelOutputId = "sequence" | "summary" | "status";
export type NativeControlSelector = "#card" | "#append" | "#remove" | "#export";
export type ModelOutputSelector = "#sequence" | "#summary" | "#status";
export type CustomEventName = never;
