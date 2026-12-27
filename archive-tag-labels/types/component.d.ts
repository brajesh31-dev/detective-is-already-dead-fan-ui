/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#tag": HTMLSelectElement;
  readonly "#add": HTMLButtonElement;
  readonly "#export": HTMLButtonElement;
  readonly "#tags": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
