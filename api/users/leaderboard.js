const { getPool } = require('../_lib/database');
const { handlePreflight, methodNotAllowed, sendJson, setCorsHeaders } = require('../_lib/http');

module.exports = async function handler(req, res) {
  if (handlePreflight(req, res)) {
    return;
  }

  setCorsHeaders(res);

  if (req.method !== 'GET') {
    return methodNotAllowed(res, ['GET', 'OPTIONS']);
  }

  try {
    const requestedLimit = Number.parseInt(req.query.limit, 10);
    const limit = Number.isNaN(requestedLimit) ? 100 : Math.min(Math.max(requestedLimit, 1), 100);

    const pool = getPool();
    const result = await pool.query(
      `SELECT id, nickname, high_score, full_name
       FROM users
       WHERE high_score > 0
       ORDER BY high_score DESC, updated_at ASC
       LIMIT $1`,
      [limit]
    );

    return sendJson(res, 200, {
      success: true,
      players: result.rows,
    });
  } catch (error) {
    console.error('Leaderboard error:', error);
    return sendJson(res, 500, { error: 'Failed to fetch leaderboard' });
  }
};
