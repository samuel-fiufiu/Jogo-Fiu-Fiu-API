const { getPool } = require('../_lib/database');
const { getUserIdFromRequest } = require('../_lib/auth');
const { handlePreflight, methodNotAllowed, sendJson, setCorsHeaders } = require('../_lib/http');

module.exports = async function handler(req, res) {
  if (handlePreflight(req, res)) {
    return;
  }

  setCorsHeaders(res);

  if (req.method !== 'GET') {
    return methodNotAllowed(res, ['GET', 'OPTIONS']);
  }

  const userId = getUserIdFromRequest(req);
  if (!userId) {
    return sendJson(res, 401, { error: 'Missing or invalid token' });
  }

  try {
    const pool = getPool();
    const result = await pool.query(
      'SELECT id, email, phone, full_name, nickname, high_score, created_at FROM users WHERE id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return sendJson(res, 404, { error: 'User not found' });
    }

    return sendJson(res, 200, result.rows[0]);
  } catch (error) {
    console.error('Profile error:', error);
    return sendJson(res, 500, { error: 'Failed to fetch profile' });
  }
};
