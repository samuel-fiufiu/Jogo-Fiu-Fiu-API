const { getPool } = require('../_lib/database');
const { getUserIdFromRequest } = require('../_lib/auth');
const { handlePreflight, methodNotAllowed, sendJson, setCorsHeaders } = require('../_lib/http');

module.exports = async function handler(req, res) {
  if (handlePreflight(req, res)) {
    return;
  }

  setCorsHeaders(res);

  if (req.method !== 'POST') {
    return methodNotAllowed(res, ['POST', 'OPTIONS']);
  }

  const userId = getUserIdFromRequest(req);
  if (!userId) {
    return sendJson(res, 401, { error: 'Missing or invalid token' });
  }

  try {
    const { score } = req.body || {};
    if (typeof score !== 'number' || score < 0) {
      return sendJson(res, 400, { error: 'Invalid score' });
    }

    const pool = getPool();
    const result = await pool.query(
      `UPDATE users
       SET high_score = CASE WHEN high_score < $1 THEN $1 ELSE high_score END,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING id, high_score`,
      [score, userId]
    );

    if (result.rows.length === 0) {
      return sendJson(res, 404, { error: 'User not found' });
    }

    return sendJson(res, 200, {
      success: true,
      high_score: result.rows[0].high_score,
    });
  } catch (error) {
    console.error('Update score error:', error);
    return sendJson(res, 500, { error: 'Failed to update score' });
  }
};
