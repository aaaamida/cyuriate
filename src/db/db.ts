import { Database } from "@db/sqlite";
import { Context } from "@hono/hono";

export const db = new Database(new URL("../../yuri.db", import.meta.url).pathname);

export function getAllManga(): Response {
        const rows = db.prepare("SELECT * FROM manga").all();
        return Response.json(rows);
}

export function getMangaWithId(ctx: Context): Response {
        const id = ctx.req.param("id");
        const row = db.prepare("SELECT * FROM manga WHERE id = ?").get(id);

        if (!row) return ctx.json({ error: `Entry with ID ${id} not found` }, 404);

        return ctx.json(row);
}

export async function setMangaReviewScore(ctx: Context): Promise<Response> {
        const body = await ctx.req.json();
        db
                .prepare("UPDATE manga SET review = ?, personal_score = ? WHERE id = ?")
                .run(body.review, body.personalScore, body.id);

        return ctx.json({ status: "Review added successfully."}, 201);
}

export function deleteMangaReviewScore(ctx: Context): Response {
        const id = ctx.req.param("id");
        db
                .prepare("UPDATE manga SET review = NULL,personal_score = NULL WHERE id = ?")
                .run(id);

        if (db.changes === 0) return ctx.json({ error: `Entry with ID ${id} not found` }, 404);

        return ctx.json({ status: "Review deleted successfully." }, 200);
}

export async function updateMangaReview(ctx: Context): Promise<Response> {
        const body = await ctx.req.json();
        db
                .prepare("UPDATE manga SET review = ? WHERE id = ?")
                .run(body.review, body.id);

        return ctx.json({ status: "Review updated successfully." }, 200);
}

export async function updateMangaScore(ctx: Context): Promise<Response> {
        const body = await ctx.req.json();
        db
                .prepare("UPDATE manga SET personal_score = ? WHERE id = ?")
                .run(body.personalScore, body.id);

        return ctx.json({ status: "Review updated successfully." }, 200);
}
