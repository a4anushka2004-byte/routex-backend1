import Order from '../models/Order.js';
import User from '../models/User.js';
import Wallet from '../models/Wallet.js';
import Transaction from '../models/Transaction.js';
import { emitToUser, emitToAll } from '../services/socketService.js';

// @desc    Get orders (filtered by role and zone)
// @route   GET /api/orders
// @access  Private
const getOrders = async (req, res) => {
    try {
        let filter = {};

        if (req.user.role === 'partner') {
            filter = { $or: [{ status: 'pending' }, { assignedPartner: req.user._id }] };
        } else if (req.user.role === 'fleet_manager') {
            filter = { $or: [{ pickupZone: req.user.zone }, { dropoffZone: req.user.zone }] };
        }
        // Admin sees everything

        const orders = await Order.find(filter)
            .populate('assignedPartner', 'name email')
            .populate('pickupZone', 'name')
            .populate('dropoffZone', 'name');
            
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Accept an order
// @route   PUT /api/orders/:id/accept
// @access  Private (Partner)
const acceptOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (order) {
            if (order.status !== 'pending' && order.status !== 'assigned') {
                res.status(400).json({ message: 'Order already accepted or unavailable' });
                return;
            }

            order.assignedPartner = req.user._id;
            order.status = 'accepted';
            
            const updatedOrder = await order.save();
            
            // Notify Admin and Fleet Dashboards
            emitToAll('order_status_updated', {
                orderId: order._id,
                status: 'accepted',
                partnerId: req.user._id,
                partnerName: req.user.name
            });
            
            res.json(updatedOrder);
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Complete an order and update wallet
// @route   PUT /api/orders/:id/complete
// @access  Private (Partner)
const completeOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (order) {
            if (order.status === 'delivered') {
                 res.status(400).json({ message: 'Order already completed' });
                 return;
            }

            if (order.assignedPartner.toString() !== req.user._id.toString()) {
                res.status(401).json({ message: 'Not authorized to complete this order' });
                return;
            }

            order.status = 'delivered';
            await order.save();

            // Notify Admin and Fleet Dashboards
            emitToAll('order_status_updated', {
                orderId: order._id,
                status: 'delivered'
            });

            // Update Wallet & Transaction
            let wallet = await Wallet.findOne({ user: req.user._id });
            if (!wallet) {
                wallet = await Wallet.create({ user: req.user._id, balance: 0 });
            }

            await Transaction.create({
                wallet: wallet._id,
                amount: order.payout,
                type: 'credit',
                status: 'completed',
                description: `Payout for order ${order.orderId}`,
                paymentMethod: 'system'
            });

            wallet.balance += order.payout;
            await wallet.save();

            res.json({ message: 'Order completed', walletBalance: wallet.balance });
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new order (Admin/System)
// @route   POST /api/orders
// @access  Private/Admin
const createOrder = async (req, res) => {
    try {
        const order = await Order.create(req.body);
        
        // If the order is assigned to a partner immediately, emit socket event
        if (order.assignedPartner) {
            emitToUser(order.assignedPartner, 'new_order', {
                orderId: order.orderId,
                pickupAddress: order.pickupAddress,
                dropoffAddress: order.dropoffAddress,
                payout: order.payout,
                distance: order.distance,
                _id: order._id
            });
        }
        
        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export { getOrders, acceptOrder, completeOrder, createOrder };
