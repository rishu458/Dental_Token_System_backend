import {pool} from '../db.js';
import {Token} from "../utils/tokenGeneration.js";

export const createTokenService = async (age, reason, isPregnant, nic, state, telephone) => {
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
    let isNextDayBooking = false;

    // Determine the minimum allowed scheduled date based on current time
    const isAfter1PM = currentDate.getHours() >= 16;
    const minimumScheduledDate = new Date(currentDate);

    if (isAfter1PM) {
        // After 1PM: earliest slot is tomorrow
        minimumScheduledDate.setDate(minimumScheduledDate.getDate() + 1);
        isNextDayBooking = true;
    }
    // Before 1PM: earliest slot is today (no change needed)
    minimumScheduledDate.setHours(0, 0, 0, 0); // Normalize to midnight for date comparison

    if (result.rows.length === 0) {
        // No existing bookings — start fresh from the minimum allowed date
        LastToken = 1;
        SheduledDate = new Date(minimumScheduledDate);
    } else {
        LastToken = result.rows[0].last_token;
        SheduledDate = new Date(result.rows[0].scheduled_date);
        SheduledDate.setHours(0, 0, 0, 0); // Normalize for comparison

        // If the last scheduled date is in the past (or before our minimum), jump forward
        if (SheduledDate < minimumScheduledDate) {
            isNextDayBooking = true;
            SheduledDate = new Date(minimumScheduledDate);
            LastToken = 1;

        } else if (LastToken >= 10) {
            // Token limit hit — roll over to the next day
            LastToken = 1;
            SheduledDate.setDate(SheduledDate.getDate() + 1);
            isNextDayBooking = true;
        } else {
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
         (token_date, token_number, patient_nic, priority_value, status, age, purpose, telephone)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [FormattedDate, tokenNumber, nic, priority, state, age, reason, telephone]
    );

    //save patient details if not already exist
    await pool.query(
        `INSERT INTO patients 
        (nic, age, ispregnant) VALUES ($1, $2, $3) ON CONFLICT (nic) DO NOTHING`,
        [nic, age, isPregnant]
    );

    return {
        state,
        nic,
        telephone,
        tokenNumber,
        priority,
        lastToken: LastToken,
        scheduledDate: FormattedDate,
        isNextDayBooking
    };
};