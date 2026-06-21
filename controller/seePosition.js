import { getPosition } from "../services/PositionService.js";
export const SeePosition = async (req, res) => {
    try{

        const {date,tokenNumber,nic}=req.body;
        const position = await getPosition(date, tokenNumber, nic);
        console.log("Token Number:", tokenNumber);
        console.log("NIC:", nic);
        console.log("Position:", position);
        res.status(200).json({
            message: "Position fetched successfully",
            position: position,
        });
    }catch (error) {
        console.error("Error fetching position:", error);
        res.status(500).json({
            message: "Error fetching position",
        });
    }
};
    