const Reference = require('../models/reference');

// POST - Add new reference
exports.add = async (req, res, next) => {
  try {
    const reference = new Reference(req.body);
    const saved = await reference.save();
    res.status(201).json({
      success: true,
      message: 'Reference added successfully.',
      data: {
        firstname: saved.firstname,
        lastname: saved.lastname,
        email: saved.email,
        position: saved.position,
        company: saved.company,
        id: saved._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// GET - Get all references
exports.getAll = async (req, res, next) => {
  try {
    const references = await Reference.find();
    res.json({
      success: true,
      message: 'References list retrieved successfully.',
      data: references.map(ref => ({
        firstname: ref.firstname,
        lastname: ref.lastname,
        email: ref.email,
        position: ref.position,
        company: ref.company,
        id: ref._id
      }))
    });
  } catch (err) {
    next(err);
  }
};

// GET - Get reference by ID
exports.getById = async (req, res, next) => {
  try {
    const reference = await Reference.findById(req.params.id);
    if (!reference) {
      return res.status(404).json({ success: false, message: 'Reference not found.' });
    }
    res.json({
      success: true,
      message: 'Reference retrieved successfully.',
      data: {
        firstname: reference.firstname,
        lastname: reference.lastname,
        email: reference.email,
        position: reference.position,
        company: reference.company,
        id: reference._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// PUT - Update reference by ID
exports.update = async (req, res, next) => {
  try {
    const reference = await Reference.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!reference) {
      return res.status(404).json({ success: false, message: 'Reference not found.' });
    }
    res.json({
      success: true,
      message: 'Reference updated successfully.'
    });
  } catch (err) {
    next(err);
  }
};

// DELETE - Remove reference by ID
exports.remove = async (req, res, next) => {
  try {
    const reference = await Reference.findByIdAndDelete(req.params.id);
    if (!reference) {
      return res.status(404).json({ success: false, message: 'Reference not found.' });
    }
    res.json({
      success: true,
      message: 'Reference deleted successfully.'
    });
  } catch (err) {
    next(err);
  }
};
