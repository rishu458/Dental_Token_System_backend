import {pool} from '../db.js';
import {Token} from "../utils/tokenGeneration.js";

export const createTokenService = async (age, reason, isPregnant, nic,state) => {
    let currentDate = new Date();

    const priority = Token(age, reason, isPregnant);

    const result = await pool.query(
            `SELECT last_token, scheduled_date
            FROM token_counter
            ORDER BY booking_id DESC
            LIMIT 1`,    
    );
    let LastToken;
    let SheduledDate;
    
    if (result.rows.length == 0) {
        LastToken = 1;
        SheduledDate = new Date();
    } else {
        LastToken = result.rows[0].last_token;
        SheduledDate = result.rows[0].scheduled_date;
        if (LastToken >= 10) {
            LastToken = 1;
            SheduledDate.setDate(SheduledDate.getDate() + 1);
        }else{
            LastToken = LastToken + 1;
        }
    } 
    const tokenNumber = `D${String(LastToken).padStart(3, '0')}-P${priority}`;
    const FormattedDate = SheduledDate.toLocaleDateString('en-CA');
    
    await pool.query(
        `INSERT INTO token_counter (created_at, token_number, last_token, scheduled_date) VALUES ($1, $2, $3, $4)`,
        [currentDate, tokenNumber, LastToken, FormattedDate]
    );

    await pool.query(
        `INSERT INTO tokens 
        (token_date, token_number, patient_nic, priority_value, status, age, purpose)
        VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [FormattedDate, tokenNumber, nic, priority, state, age, reason]
    );
    
    return {
        state,
        nic,
        tokenNumber,
        priority,
        lastToken: LastToken,
        scheduledDate: FormattedDate
    };
}