/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#title": HTMLInputElement;
  readonly "#sub": HTMLTextAreaElement;
  readonly "#theme": HTMLSelectElement;
  readonly "#poster": HTMLDivElement;
  readonly "#headline": HTMLHeadingElement;
  readonly "#subtitle": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
