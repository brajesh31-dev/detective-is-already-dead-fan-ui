/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#book": HTMLSelectElement;
  readonly "#reader": HTMLSelectElement;
  readonly "#lend": HTMLButtonElement;
  readonly "#books": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
