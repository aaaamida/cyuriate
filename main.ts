import { meow } from "./src/ui/ui.ts";
import {
        deleteMangaReviewScore,
        getAllManga,
        getMangaWithId,
        setMangaReviewScore,
        updateMangaReview,
        updateMangaScore,
} from "./src/db/db.ts";

import { Hono } from "@hono/hono";

const app = new Hono();

app.get("/meow", meow);

app.get("/api", getAllManga);

app.get("/api/manga", getAllManga);
app.get("/api/manga/:id", getMangaWithId);
app.post("/api/manga/:id", setMangaReviewScore);
app.delete("/api/manga/:id", deleteMangaReviewScore);
app.patch("/api/manga/:id", updateMangaReview);
app.patch("/api/manga/:id", updateMangaScore);

app.notFound((ctx) => { return ctx.text("Not Found", 404) });

if (import.meta.main) {
        const server = Deno.serve(app.fetch);
        Deno.addSignalListener("SIGINT", async () => {
                console.log("Interrupt signal detected. Shutting down.");
                await server.shutdown();
        })
}
