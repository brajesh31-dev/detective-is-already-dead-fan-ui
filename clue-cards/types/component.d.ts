/** Source-only native selector map. No runtime exports, custom events or package API. */
export interface ChapterSelectors {
  readonly "#prev": HTMLButtonElement;
  readonly "#reveal": HTMLButtonElement;
  readonly "#next": HTMLButtonElement;
  readonly "#card": HTMLDivElement;
  readonly "#clue": HTMLHeadingElement;
  readonly "#answer": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
