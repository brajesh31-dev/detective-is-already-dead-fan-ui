/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#item": HTMLSelectElement;
  readonly "#priority": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#serve": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#queue": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
