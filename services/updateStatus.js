import {pool} from '../db.js';

// Update token status (e.g., waiting → done)
export const updateTokenStatus = async (tokenNumber, newStatus, date) => {
    try {
        const result = await pool.query(
            `
            UPDATE tokens
            SET status = $1, token_date = $3
            WHERE token_number = $2
            RETURNING *
            `,
            [newStatus, tokenNumber, date]
        );
        if (result.rows.length === 0) {
            throw new Error('Token not found');
        }
        return result.rows[0];
    }
        catch (error) {
        console.error('Error updating token status:', error);
        throw new Error('Internal server error');
    }
};