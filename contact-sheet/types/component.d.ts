/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#only": HTMLInputElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#meter": HTMLProgressElement;
  readonly "#list": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
