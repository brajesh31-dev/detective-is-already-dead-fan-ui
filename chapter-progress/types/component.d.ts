/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#total": HTMLInputElement;
  readonly "#read": HTMLInputElement;
  readonly "#meter": HTMLProgressElement;
  readonly "#percent": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
