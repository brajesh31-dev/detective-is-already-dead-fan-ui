/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#caption": HTMLInputElement;
  readonly "#align": HTMLSelectElement;
  readonly "#print": HTMLDivElement;
  readonly "#photo": HTMLDivElement;
  readonly "#text": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
