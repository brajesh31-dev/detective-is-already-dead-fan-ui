// Source-only native DOM selector contract. No runtime exports.
export type ComponentSlug = "tile-mosaic";
export type NativeControlId = "tile" | "mirror" | "undo";
export type ModelOutputId = "tiles" | "summary" | "status";
export type NativeControlSelector = "#tile" | "#mirror" | "#undo";
export type ModelOutputSelector = "#tiles" | "#summary" | "#status";
export type CustomEventName = never;
