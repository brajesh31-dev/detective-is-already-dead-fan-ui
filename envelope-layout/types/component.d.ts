/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#color": HTMLInputElement;
  readonly "#flip": HTMLButtonElement;
  readonly "#envelope": HTMLDivElement;
  readonly "#name-out": HTMLParagraphElement;
  readonly "#seal": HTMLSpanElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
