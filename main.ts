export function handler(req: Request): Response {
  const url = new URL(req.url);

  if (url.pathname === "/api") {
    return Response.json({
      message: "Hello, world!",
      time: new Date().toISOString(),
    });
  }

  return new Response("<h1>Welcome to Deno!</h1>", {
    headers: { "content-type": "text/html" },
  });
}

// @ts-ignore: Property 'main' does not exist
if (import.meta.main) {
  // @ts-ignore: Deno not found?
  Deno.serve(handler);
}
