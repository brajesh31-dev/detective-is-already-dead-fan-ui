/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#page": HTMLInputElement;
  readonly "#label": HTMLInputElement;
  readonly "#color": HTMLInputElement;
  readonly "#save": HTMLButtonElement;
  readonly "#marks": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
