// Source-only native DOM selector contract. No runtime exports.
export type ComponentSlug = "stationery-stock";
export type NativeControlId = "item" | "reserve" | "return";
export type ModelOutputId = "stock" | "summary" | "status";
export type NativeControlSelector = "#item" | "#reserve" | "#return";
export type ModelOutputSelector = "#stock" | "#summary" | "#status";
export type CustomEventName = never;
