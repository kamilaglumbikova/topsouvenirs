// Kam přesměrovat po přihlášení (?next=/checkout). Jen cesty v rámci webu,
// jinak by šlo podvrhnout odkaz, který po přihlášení odvede na cizí web.
export function safeNext(value: unknown, fallback = "/account") {
  return typeof value === "string" &&
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.startsWith("/\\")
    ? value
    : fallback;
}
