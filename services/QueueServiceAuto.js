import {pool} from '../db.js';

export const getQueueAuto = async (date) => {
    try{
        const result = await pool.query(
            `
            SELECT
                t.queue_position AS position,
                t.token_number,
                t.patient_nic,
                t.priority_value,
                tc.scheduled_date,
                t.purpose,
                t.status
            FROM tokens t
            JOIN token_counter tc
                ON t.token_number = tc.token_number
            WHERE tc.scheduled_date = $1
            ORDER BY t.queue_position ASC
            `,
            [date]
        );
        return result.rows;
    }catch (error) {
        console.error('Error fetching auto queue:', error);
        throw new Error('Internal server error');
    }
};
