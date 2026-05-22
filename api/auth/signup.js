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
    const { email, phone, full_name, nickname, password } = req.body || {};

    if (!email || !phone || !full_name || !nickname || !password) {
      return sendJson(res, 400, { error: 'All fields are required' });
    }

    const pool = getPool();
    const existingUser = await pool.query(
      'SELECT 1 FROM users WHERE email = $1 OR nickname = $2',
      [email, nickname]
    );

    if (existingUser.rows.length > 0) {
      return sendJson(res, 409, { error: 'Email or nickname already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      `INSERT INTO users (email, phone, full_name, nickname, password_hash)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, email, nickname, full_name`,
      [email, phone, full_name, nickname, passwordHash]
    );

    const user = result.rows[0];
    const token = generateToken(user.id);

    return sendJson(res, 201, {
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        nickname: user.nickname,
        full_name: user.full_name,
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    return sendJson(res, 500, { error: 'Failed to register user' });
  }
};
