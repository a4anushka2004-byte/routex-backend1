import Transaction from '../models/Transaction.js';
import Wallet from '../models/Wallet.js';

// @desc    Get all transactions (Admin only)
// @route   GET /api/transactions
// @access  Private/Admin
export const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({}).populate({
            path: 'wallet',
            populate: { path: 'user', select: 'name email role' }
        });
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user's wallet and transactions
// @route   GET /api/transactions/my
// @access  Private
export const getMyTransactions = async (req, res) => {
    try {
        const wallet = await Wallet.findOne({ user: req.user._id });
        if (!wallet) {
            return res.status(404).json({ message: 'Wallet not found' });
        }
        const transactions = await Transaction.find({ wallet: wallet._id });
        res.json({ wallet, transactions });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a transaction (Internal/Admin)
// @route   POST /api/transactions
// @access  Private/Admin
export const createTransaction = async (req, res) => {
    const { userId, amount, type, description, paymentMethod, referenceId } = req.body;
    try {
        let wallet = await Wallet.findOne({ user: userId });
        if (!wallet) {
            wallet = await Wallet.create({ user: userId, balance: 0 });
        }

        const transaction = await Transaction.create({
            wallet: wallet._id,
            amount,
            type,
            description,
            paymentMethod,
            referenceId
        });

        if (type === 'credit') {
            wallet.balance += amount;
        } else {
            wallet.balance -= amount;
        }
        await wallet.save();

        res.status(201).json(transaction);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
