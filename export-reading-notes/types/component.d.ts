/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#date": HTMLInputElement;
  readonly "#note": HTMLTextAreaElement;
  readonly "#save": HTMLButtonElement;
  readonly "#search": HTMLInputElement;
  readonly "#export": HTMLButtonElement;
  readonly "#list": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
