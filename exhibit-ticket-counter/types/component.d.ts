/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#reserve": HTMLButtonElement;
  readonly "#release": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#count": HTMLDivElement;
  readonly "#meter": HTMLProgressElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
