import bcrypt from 'bcrypt';
import { pool } from '../db.js';

export const SaveControl = async (req, res) => {
    console.log("BODY:", req.body);
    const { email, password,role } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query(
            'INSERT INTO staff (email, password, role) VALUES ($1, $2, $3) RETURNING *',
            [email, hashedPassword, role]
        );
        
        res.status(201).json({ message: 'User saved successfully', user: result.rows[0] });
        console.log('User saved successfully:', result.rows[0]);

    } catch (error) {
        console.error('Error saving user:', error);
        res.status(500).json({ message: 'Error saving user', error: error.message });
    }
};