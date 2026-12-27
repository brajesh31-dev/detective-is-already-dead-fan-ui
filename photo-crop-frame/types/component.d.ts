// Source-only native DOM selector contract. No runtime exports.
export type ComponentSlug = "photo-crop-frame";
export type NativeControlId = "ratio" | "zoom" | "shift" | "export";
export type ModelOutputId = "frame" | "photo" | "summary" | "status";
export type NativeControlSelector = "#ratio" | "#zoom" | "#shift" | "#export";
export type ModelOutputSelector = "#frame" | "#photo" | "#summary" | "#status";
export type CustomEventName = never;
