import { createTokenService } from "../services/createTokenService.js";

export const getBookTokens = async (req, res) => {
    try {

        console.log("BODY:", req.body);

        const { age, reason, isPregnant, nic, state } = req.body;


        const tokenData = await createTokenService(
            age,
            reason,
            isPregnant,
            nic,
            state
        );
        
        console.log("TOKEN:", tokenData);

        res.status(200).json({
            message: 'Book token generated successfully',
            ...tokenData
        });

    }
    catch (error) {
            console.error('Error fetching book tokens:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
};

