/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#token": HTMLSelectElement;
  readonly "#bin": HTMLSelectElement;
  readonly "#sort": HTMLButtonElement;
  readonly "#check": HTMLButtonElement;
  readonly "#tokens": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
