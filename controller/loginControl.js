import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {pool} from '../db.js';
export const LoginControl = async (req, res) => {
    console.log("LOGIN REQUEST RECEIVED");
    const { email, password } = req.body;

    try{
        const result = await pool.query(
            'SELECT * FROM staff WHERE email = $1', [email]
        );
        if(result.rows.length === 0){
            return res.status(404).json({ 
                message: 'User not found'
             });
        }

        const user = result.rows[0];

        const isMatch = await bcrypt.compare(
            password, 
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({ 
                message: 'Invalid password'
             });
        }
        // Generate JWT token
        const token = jwt.sign(
            { 
                id: user.id, 
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            { 
                expiresIn: '1h' 
            }
        );
        res.json({ 
            message: 'Login successful',
            token,
            role: user.role,
            email: user.email 
        });
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
