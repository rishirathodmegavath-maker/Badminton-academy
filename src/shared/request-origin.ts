/**
 * The origins a state-changing request may come from. Always the configured address. A server on this computer may also be opened
 * as `localhost` or `127.0.0.1` (the same machine and port), so those two plain-http names are accepted for each other, and only
 * when the configured address is itself plain-http loopback. A real deployment (https, or a public host) accepts its own origin only.
 */
export function allowedRequestOrigins(baseUrl: string): string[] {
  const base = new URL(baseUrl);
  const origins = [base.origin];
  if (base.protocol === "http:" && (base.hostname === "127.0.0.1" || base.hostname === "localhost"))
    for (const host of ["127.0.0.1", "localhost"]) origins.push(`http://${host}${base.port ? `:${base.port}` : ""}`);
  return [...new Set(origins)];
}
