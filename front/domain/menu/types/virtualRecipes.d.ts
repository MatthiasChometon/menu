declare module 'virtual:recipe-catalog' {
  const catalog: Record<string, import('./raw-catalog.type').RawRecipe>;
  export default catalog;
}

declare module 'virtual:recipe-steps' {
  const loaders: Record<
    string,
    () => Promise<{ default: import('./localized.type').LocalizedSteps }>
  >;
  export default loaders;
}
