/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#label": HTMLSelectElement;
  readonly "#binding": HTMLSelectElement;
  readonly "#match": HTMLButtonElement;
  readonly "#check": HTMLButtonElement;
  readonly "#matches": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
