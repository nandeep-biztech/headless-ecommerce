export const createJsonLdScript = (id: string, jsonLdData: object) => {
  const scriptId = id;
  let script = document.getElementById(scriptId) as HTMLScriptElement;

  if (!script) {
    script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(jsonLdData);

  return () => {
    if (script.parentNode) {
      script.parentNode.removeChild(script);
    }
  };
};
