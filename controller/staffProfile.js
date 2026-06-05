
export const StaffProfile = (req, res) => {
    res.json({ 
        message: `Welcome to your staff profile, ${req.user.role}!` });
        console.log("User Info:", req.user);
        console.log("User Role:", req.user.role);
};