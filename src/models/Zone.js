import mongoose from 'mongoose';

const zoneSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String
    },
    coordinates: {
        type: [[Number]], // Array of coordinates [[lat, lng], ...] for a polygon
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Zone = mongoose.model('Zone', zoneSchema);

export default Zone;
