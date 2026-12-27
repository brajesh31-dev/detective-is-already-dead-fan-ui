/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#item": HTMLSelectElement;
  readonly "#pos": HTMLSelectElement;
  readonly "#move": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#order": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
