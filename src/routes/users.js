const express = require('express');
const pool = require('../config/database');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// Get user profile
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, email, phone, full_name, nickname, high_score, created_at FROM users WHERE id = $1',
      [req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update high score
router.post('/update-score', verifyToken, async (req, res) => {
  try {
    const { score } = req.body;

    if (typeof score !== 'number' || score < 0) {
      return res.status(400).json({ error: 'Invalid score' });
    }

    const result = await pool.query(
      `UPDATE users
       SET high_score = CASE WHEN high_score < $1 THEN $1 ELSE high_score END,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING id, high_score`,
      [score, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      success: true,
      high_score: result.rows[0].high_score
    });
  } catch (error) {
    console.error('Update score error:', error);
    res.status(500).json({ error: 'Failed to update score' });
  }
});

// Get leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const requestedLimit = Number.parseInt(req.query.limit, 10);
    const limit = Number.isNaN(requestedLimit) ? 100 : Math.min(Math.max(requestedLimit, 1), 100);

    const result = await pool.query(
      `SELECT id, nickname, high_score, full_name
       FROM users
       WHERE high_score > 0
       ORDER BY high_score DESC, updated_at ASC
       LIMIT $1`,
      [limit]
    );

    res.json({
      success: true,
      players: result.rows
    });
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

module.exports = router;
