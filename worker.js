const API_ROUTES = [
  "/api/",
  "/login",
  "/logout"
];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const isBackendRequest =
      url.pathname.startsWith("/api/") ||
      url.pathname === "/login" ||
      url.pathname === "/logout";

    if (!isBackendRequest) {
      return env.ASSETS.fetch(request);
    }

    if (!env.BACKEND_ORIGIN) {
      return Response.json(
        { error: "Backend is not configured" },
        { status: 503 }
      );
    }

    try {
      const backend = new URL(env.BACKEND_ORIGIN);

      url.protocol = backend.protocol;
      url.host = backend.host;

      return await fetch(new Request(url.toString(), request));
    } catch (error) {
      return Response.json(
        { error: "Backend temporarily unavailable" },
        { status: 502 }
      );
    }
  }
};
