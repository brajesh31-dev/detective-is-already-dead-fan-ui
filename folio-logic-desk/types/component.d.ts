/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#desk": HTMLSelectElement;
  readonly "#color": HTMLSelectElement;
  readonly "#assign": HTMLButtonElement;
  readonly "#check": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#readers": HTMLDivElement;
  readonly "#assignments": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
