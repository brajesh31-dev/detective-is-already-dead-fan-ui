/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#student": HTMLSelectElement;
  readonly "#desk": HTMLSelectElement;
  readonly "#assign": HTMLButtonElement;
  readonly "#desks": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
