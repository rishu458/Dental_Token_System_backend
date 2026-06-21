import {getQueue} from '../services/QueueService.js';
import {getQueueAuto} from '../services/QueueServiceAuto.js';
export const Queue = async (req, res) => {
    try{
        console.log("METHOD:", req.method);
        const {date} = req.query;
        const queue = await getQueue(date);
        res.status(200).json({
            message: "Queue fetched successfully",
            queue,
        });
        console.log('Queue fetched successfully:', queue);
        
    }catch (error) {
        console.error('Error fetching queue:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const QueueAuto = async (req, res) => {
    try{
        const {date} = req.body;
        const queue = await getQueueAuto(date);
        res.status(200).json({
            message: "Auto queue fetched successfully",
            queue,
        });
        console.log('Auto queue fetched successfully:', queue);
        
    }catch (error) {
        console.error('Error fetching auto queue:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};