import cron from "node-cron";
import { pool } from "../db.js";

// runs every day at 6:00 PM
cron.schedule("* 18 * * *", async () => {
    try {
        console.log("Running queue generation job...");

        await pool.query(`
            WITH ranked AS (
                SELECT
                    t.token_id,
                    ROW_NUMBER() OVER (
                        ORDER BY t.priority_value DESC, tc.created_at ASC
                    ) AS pos
                FROM tokens t
                JOIN token_counter tc
                    ON t.token_number = tc.token_number
                    AND t.token_date = tc.scheduled_date
                WHERE tc.scheduled_date = CURRENT_DATE
            )
            UPDATE tokens
            SET queue_position = ranked.pos
            FROM ranked
            WHERE tokens.token_id = ranked.token_id;
        `);

        console.log("Queue positions updated successfully at 6 PM");

    } catch (err) {
        console.error("Cron error:", err);
    }
});