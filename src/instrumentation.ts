export async function register() {
  if (process.env.NODE_ENV !== "development" || process.env.NEXT_RUNTIME !== "nodejs") {
    return;
  }

  const { server } = await import("./mocks/server");
  server.listen({ onUnhandledRequest: "bypass" });
}
