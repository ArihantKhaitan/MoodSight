// Offline mode stub for ai object to prevent imports from failing when unused.
export const ai = {
  definePrompt: () => async () => ({ output: null }),
  defineFlow: (_cfg: any, fn: any) => fn,
  defineTool: (_def: any, _impl: any) => async () => 0,
};
