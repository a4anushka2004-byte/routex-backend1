import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    orderId: {
        type: String,
        required: true,
        unique: true
    },
    company: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true
    },
    payout: {
        type: Number,
        required: true
    },
    weight: {
        type: String
    },
    pickupAddress: {
        name: String,
        address: String,
        contactName: String,
        contactPhone: String
    },
    dropoffAddress: {
        name: String,
        address: String,
        contactName: String,
        contactPhone: String
    },
    status: {
        type: String,
        enum: ['pending', 'assigned', 'accepted', 'picked_up', 'in_transit', 'delivered', 'cancelled', 'returned'],
        default: 'pending'
    },
    assignedPartner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    assignedFleetManager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    pickupZone: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Zone'
    },
    dropoffZone: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Zone'
    },
    payoutStatus: {
        type: String,
        enum: ['pending', 'approved', 'paid', 'failed'],
        default: 'pending'
    },
    distance: {
        type: String
    },
    duration: {
        type: String
    }
}, {
    timestamps: true
});

const Order = mongoose.model('Order', orderSchema);

export default Order;
