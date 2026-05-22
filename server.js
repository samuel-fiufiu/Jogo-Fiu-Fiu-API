import "dotenv/config";
import cors from "cors";
import express from "express";
import { neon } from "@neondatabase/serverless";

const app = express();
const port = process.env.PORT || 3000;
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL nao configurada.");
}

const sql = neon(databaseUrl);

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/leaderboard", async (req, res) => {
  const requestedLimit = Number(req.query.limit || 5);
  const limit = Math.min(Math.max(requestedLimit, 1), 20);

  try {
    const scores = await sql`
      select name, score
      from leaderboard_scores
      order by score desc, created_at asc
      limit ${limit}
    `;
    res.json({ scores });
  } catch (error) {
    console.error("GET /leaderboard error:", error);
    res.status(500).json({ error: "Falha ao consultar leaderboard." });
  }
});

app.post("/leaderboard", async (req, res) => {
  const rawName = String(req.body?.name || "").trim();
  const score = Number(req.body?.score);
  const name = rawName.slice(0, 20);

  if (!name) {
    return res.status(400).json({ error: "Nome invalido." });
  }
  if (!Number.isFinite(score) || score < 0) {
    return res.status(400).json({ error: "Pontuacao invalida." });
  }

  try {
    await sql`
      insert into leaderboard_scores (name, score)
      values (${name}, ${Math.floor(score)})
      on conflict (name)
      do update set
        score = excluded.score,
        created_at = now()
    `;

    await sql`
      delete from leaderboard_scores
      where id not in (
        select id
        from leaderboard_scores
        order by score desc, created_at asc
        limit 5
      )
    `;

    res.status(201).json({ ok: true });
  } catch (error) {
    console.error("POST /leaderboard error:", error);
    res.status(500).json({ error: "Falha ao salvar pontuacao." });
  }
});

app.listen(port, () => {
  console.log(`Leaderboard API rodando na porta ${port}`);
});
