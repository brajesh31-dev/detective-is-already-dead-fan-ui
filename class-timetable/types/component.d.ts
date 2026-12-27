/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#activity": HTMLInputElement;
  readonly "#start": HTMLInputElement;
  readonly "#end": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#sessions": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
