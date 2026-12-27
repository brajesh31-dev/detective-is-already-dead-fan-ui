/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#frame": HTMLSelectElement;
  readonly "#mat": HTMLSelectElement;
  readonly "#apply": HTMLButtonElement;
  readonly "#swap": HTMLButtonElement;
  readonly "#frames": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
