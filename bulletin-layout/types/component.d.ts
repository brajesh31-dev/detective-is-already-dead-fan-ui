/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#layout": HTMLSelectElement;
  readonly "#gap": HTMLInputElement;
  readonly "#board": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
