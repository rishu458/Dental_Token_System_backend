import { createTokenService } from "../services/createTokenService.js";

export const getBookTokens = async (req, res) => {
    try {

        console.log("BODY:", req.body);

        const { age, reason, isPregnant, nic, state, telephone } = req.body;


        const tokenData = await createTokenService(
            age,
            reason,
            isPregnant,
            nic,
            state,
            telephone
        );
        
        console.log("TOKEN:", tokenData);

        res.status(200).json({
            message: tokenData.isNextDayBooking ? "Today's bookings are closed. Your appointment has been scheduled for the next available date." 
            : "Book token generated successfully",
            ...tokenData
        });

    }
    catch (error) {
            console.error('Error fetching book tokens:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
};

