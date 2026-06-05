
export const ProfileControl = (req, res) => {
    res.json({ 
        message: `Welcome to your profile, ${req.user.role}!` });
        console.log("User Info:", req.user);
        console.log("User Role:", req.user.role);
};