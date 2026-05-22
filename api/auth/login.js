const bcrypt = require('bcryptjs');
const { getPool } = require('../_lib/database');
const { generateToken } = require('../_lib/auth');
const { handlePreflight, methodNotAllowed, sendJson, setCorsHeaders } = require('../_lib/http');

module.exports = async function handler(req, res) {
  if (handlePreflight(req, res)) {
    return;
  }

  setCorsHeaders(res);

  if (req.method !== 'POST') {
    return methodNotAllowed(res, ['POST', 'OPTIONS']);
  }

  try {
    const { username, password } = req.body || {};

    if (!username || !password) {
      return sendJson(res, 400, { error: 'Username and password are required' });
    }

    const pool = getPool();
    const result = await pool.query('SELECT * FROM users WHERE nickname = $1', [username]);

    if (result.rows.length === 0) {
      return sendJson(res, 401, { error: 'Invalid username or password' });
    }

    const user = result.rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return sendJson(res, 401, { error: 'Invalid username or password' });
    }

    const token = generateToken(user.id);

    return sendJson(res, 200, {
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        nickname: user.nickname,
        full_name: user.full_name,
        high_score: user.high_score,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return sendJson(res, 500, { error: 'Failed to login' });
  }
};
