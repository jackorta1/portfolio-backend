const Service = require('../models/service');

// POST - Add new service
exports.add = async (req, res, next) => {
  try {
    const service = new Service(req.body);
    const saved = await service.save();
    res.status(201).json({
      success: true,
      message: 'Service added successfully.',
      data: {
        title: saved.title,
        description: saved.description,
        id: saved._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// GET - Get all services
exports.getAll = async (req, res, next) => {
  try {
    const services = await Service.find();
    res.json({
      success: true,
      message: 'Services list retrieved successfully.',
      data: services.map(svc => ({
        title: svc.title,
        description: svc.description,
        id: svc._id
      }))
    });
  } catch (err) {
    next(err);
  }
};

// GET - Get service by ID
exports.getById = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    res.json({
      success: true,
      message: 'Service retrieved successfully.',
      data: {
        title: service.title,
        description: service.description,
        id: service._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// PUT - Update service by ID
exports.update = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    res.json({
      success: true,
      message: 'Service updated successfully.'
    });
  } catch (err) {
    next(err);
  }
};

// DELETE - Remove service by ID
exports.remove = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    res.json({
      success: true,
      message: 'Service deleted successfully.'
    });
  } catch (err) {
    next(err);
  }
};
