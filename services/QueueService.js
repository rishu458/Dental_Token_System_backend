import {pool} from '../db.js';

export const getQueue = async (date) => {
    try{
        const result = await pool.query(
            `
            SELECT
                ROW_NUMBER() OVER (
                    ORDER BY t.priority_value DESC
                ) AS position,
                t.token_number,
                t.patient_nic,
                t.priority_value,
                TO_CHAR(tc.scheduled_date, 'YYYY-MM-DD') AS scheduled_date,
                t.purpose,
                t.status
            FROM tokens t
            JOIN token_counter tc
                ON t.token_number = tc.token_number
                AND t.token_date::date = tc.scheduled_date::date
            WHERE tc.scheduled_date = $1
            ORDER BY t.priority_value DESC
            `,
            [date]
        );
        return result.rows;
    }catch (error) {
        console.error('Error fetching queue:', error);
        throw new Error('Internal server error');
    }
};
