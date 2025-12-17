// ⚡ Bolt Optimization: Template Compilation Cache
// By caching the compiled Handlebars templates, we avoid the expensive
// Handlebars.compile() operation on every single render call.
// The compilation happens only once per template, and subsequent
// calls retrieve the compiled function from this cache.
// Impact: Significantly speeds up rendering, especially when adding,
// deleting, or saving contacts frequently.
const templatesCache = {};

function render (name, data) {
  const templateName = name + 'Template';

  // Check if the template is already compiled and cached
  if (!templatesCache[templateName]) {
    // If not, compile it and store it in the cache
    const templateElement = document.getElementById(templateName);
    const templateSource = templateElement.innerHTML;
    templatesCache[templateName] = Handlebars.compile(templateSource);
  }

  // Use the compiled template from the cache
  const renderFn = templatesCache[templateName];
  return renderFn(data);
}
