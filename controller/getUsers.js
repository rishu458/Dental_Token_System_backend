import { pool } from '../db.js';

export const GateUser = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM employee');
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};