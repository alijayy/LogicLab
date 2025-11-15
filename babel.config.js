module.exports = function(api) {
  api.cache(true);
  return {
    // Use the expo preset and set jsxImportSource to nativewind so JSX pragma
    // points to nativewind without adding the nativewind/babel plugin which
    // can cause compatibility issues in some environments.
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }]],
  };
};