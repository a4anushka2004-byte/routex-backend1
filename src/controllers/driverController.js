import User from '../models/User.js';

// @desc    Get driver profile
// @route   GET /api/driver/profile
// @access  Private
const getDriverProfile = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            walletBalance: user.walletBalance,
            isOnline: user.isOnline,
            phone: user.phone,
            address: user.address,
            vehicleType: user.vehicleType,
            licensePlate: user.licensePlate,
            capacity: user.capacity
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc    Update driver status (online/offline)
// @route   PUT /api/driver/status
// @access  Private
const updateDriverStatus = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.isOnline = req.body.isOnline;
        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            isOnline: updatedUser.isOnline
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc    Get wallet balance
// @route   GET /api/driver/wallet
// @access  Private
const getWalletBalance = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        res.json({
            walletBalance: user.walletBalance
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

// @desc    Update driver profile
// @route   PUT /api/driver/profile
// @access  Private
const updateDriverProfile = async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        user.phone = req.body.phone || user.phone;
        user.address = req.body.address || user.address;
        user.vehicleType = req.body.vehicleType || user.vehicleType;
        user.licensePlate = req.body.licensePlate || user.licensePlate;
        user.capacity = req.body.capacity || user.capacity;

        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            phone: updatedUser.phone,
            address: updatedUser.address,
            vehicleType: updatedUser.vehicleType,
            licensePlate: updatedUser.licensePlate,
            capacity: updatedUser.capacity,
            role: updatedUser.role,
            isOnline: updatedUser.isOnline
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

export { getDriverProfile, updateDriverStatus, getWalletBalance, updateDriverProfile };
