/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#pages": HTMLInputElement;
  readonly "#signature": HTMLInputElement;
  readonly "#booklet": HTMLDivElement;
  readonly "#blanks": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
