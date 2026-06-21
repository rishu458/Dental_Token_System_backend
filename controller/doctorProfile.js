import {getQueue} from '../services/queueService.js';
export const DoctorProfile = async (req, res) => {
    try{
        console.log('Welcome to doctor profile');
        const {date} = req.body;
        const queue = await getQueue(date);
        res.status(200).json({
            message: "patient list fetched successfully",
            queue,
        });
        console.log('Patient list fetched successfully:', queue);
    }catch (error) {
        console.error('Error fetching doctor profile:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};