
export const authorizeRoles = (allowedRoles) => {
    return (req, res, next) => {

        //check if user info is available in the request
        if(!req.user){
            return res.status(401).json({
                message: 'Unauthorized'
             });
        }
        //check if the role is assigned to the user
        if(!req.user.role){
            return res.status(403).json({ message: 'Forbidden' });
        }
        //check if the user's role is in the list of allowed roles
        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).json({ message: 'Forbidden2' });
        }

        next();
    };
};