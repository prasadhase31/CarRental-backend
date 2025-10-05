import Driver from "../models/Driver.js";

// Add new driver
export const addDriver = async (req, res) => {
  try {
    const driver = await Driver.create(req.body);
    res.json({ success: true, driver });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all drivers
export const getAllDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find();
    res.json({ success: true, drivers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update driver status
export const updateDriverStatus = async (req, res) => {
  try {
    const { driverId, status } = req.body;
    const driver = await Driver.findByIdAndUpdate(
      driverId,
      { status },
      { new: true }
    );
    res.json({ success: true, driver });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
