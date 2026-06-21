let started = false;

export async function initMocks() {
  if (started || process.env.NODE_ENV !== "development") {
    return;
  }

  started = true;
  const { worker } = await import("./browser");
  await worker.start({ onUnhandledRequest: "bypass" });
}
