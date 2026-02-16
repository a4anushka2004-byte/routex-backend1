import Zone from '../models/Zone.js';

// @desc    Create a new zone
// @route   POST /api/zones
// @access  Private/Admin
export const createZone = async (req, res) => {
    try {
        const zone = await Zone.create(req.body);
        res.status(201).json(zone);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all zones
// @route   GET /api/zones
// @access  Private
export const getZones = async (req, res) => {
    try {
        const zones = await Zone.find({});
        res.json(zones);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get zone by ID
// @route   GET /api/zones/:id
// @access  Private
export const getZoneById = async (req, res) => {
    try {
        const zone = await Zone.findById(req.params.id);
        if (zone) {
            res.json(zone);
        } else {
            res.status(404).json({ message: 'Zone not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a zone
// @route   PUT /api/zones/:id
// @access  Private/Admin
export const updateZone = async (req, res) => {
    try {
        const zone = await Zone.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(zone);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a zone
// @route   DELETE /api/zones/:id
// @access  Private/Admin
export const deleteZone = async (req, res) => {
    try {
        await Zone.findByIdAndDelete(req.params.id);
        res.json({ message: 'Zone removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
