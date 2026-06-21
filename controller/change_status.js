import {updateTokenStatus} from '../services/updateStatus.js';

export const ChangeStatus = async (req, res) => {
    try{
        const {tokenNumber, newStatus,date} = req.body;

        const allowedStatuses = ['waiting', 'done', 'cancelled'];

        if (!allowedStatuses.includes(newStatus)) {
            return res.status(400).json({ 
                message: 'Invalid status. Allowed statuses are: waiting, done, cancelled'
             });
        }

        const result = await updateTokenStatus(tokenNumber, newStatus,date);
        return res.status(200).json({
            message: 'Status updated successfully',
            result
        });
        
        
    }catch (error) {
        if (error.message === 'Token not found') {
            return res.status(404).json({ error: 'Token not found' });
        }
        return res.status(500).json({ error: 'Internal server error' });
    }
};