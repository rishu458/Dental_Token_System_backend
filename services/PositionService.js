
import {pool} from '../db.js';

export const getPosition = async (
    date,
    tokenNumber,
    nic
) => {
    try {
        const result = await pool.query(
            `
            SELECT *
            FROM (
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
                WHERE tc.scheduled_date = $1
            ) q
            WHERE q.token_number = $2
            AND q.patient_nic = $3
            `,
            [date, tokenNumber, nic]
        );

        return result.rows[0];
    } catch (error) {
        console.error('Error fetching patient position:', error);
        throw new Error('Internal server error');
    }
};

