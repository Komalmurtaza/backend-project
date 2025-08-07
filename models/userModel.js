const db = require('../config/db');

const User = {
  getAll: async () => {
    const result = await db.query('SELECT * FROM users');
    return result.rows;
  },
  create: async (name, email) => {
    const result = await db.query(
      'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
      [name, email]
    );
    return result.rows[0];
  }
};

module.exports = User;
