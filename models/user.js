const pool = require('../db');

async function findOrCreateUser(firebaseUid, email, name = null) {
  const client = await pool.connect();
  try {
    let result = await client.query('SELECT * FROM users WHERE firebase_uid = $1', [firebaseUid]);
    if (result.rows.length === 0) {
      result = await client.query(
        'INSERT INTO users (firebase_uid, email, name) VALUES ($1, $2, $3) RETURNING *',
        [firebaseUid, email, name]
      );
    }
    return result.rows[0];
  } finally {
    client.release();
  }
}

async function updateUserSubscription(firebaseUid, status, plan, endDate) {
  const client = await pool.connect();
  try {
    await client.query(
      `UPDATE users SET subscription_status = $1, subscription_plan = $2, subscription_end_date = $3 WHERE firebase_uid = $4`,
      [status, plan, endDate, firebaseUid]
    );
  } finally {
    client.release();
  }
}

async function hasActiveSubscription(firebaseUid) {
  const result = await pool.query(
    'SELECT subscription_status FROM users WHERE firebase_uid = $1',
    [firebaseUid]
  );
  return result.rows[0]?.subscription_status === 'active';
}

module.exports = { findOrCreateUser, updateUserSubscription, hasActiveSubscription };