const User = require('../models/user');

// POST - Add new user
exports.add = async (req, res, next) => {
  try {
    const user = new User(req.body);
    const saved = await user.save();
    res.status(201).json({
      success: true,
      message: 'User added successfully.',
      data: {
        firstname: saved.firstname,
        lastname: saved.lastname,
        email: saved.email,
        password: saved.password,
        created: saved.created,
        updated: saved.updated,
        id: saved._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// GET - Get all users
exports.getAll = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json({
      success: true,
      message: 'Users list retrieved successfully.',
      data: users.map(user => ({
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        password: user.password,
        created: user.created,
        updated: user.updated,
        id: user._id
      }))
    });
  } catch (err) {
    next(err);
  }
};

// GET - Get user by ID
exports.getById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.json({
      success: true,
      message: 'User retrieved successfully.',
      data: {
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        password: user.password,
        created: user.created,
        updated: user.updated,
        id: user._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// PUT - Update user by ID
exports.update = async (req, res, next) => {
  try {
    req.body.updated = Date.now();
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.json({
      success: true,
      message: 'User updated successfully.'
    });
  } catch (err) {
    next(err);
  }
};

// DELETE - Remove user by ID
exports.remove = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.json({
      success: true,
      message: 'User deleted successfully.'
    });
  } catch (err) {
    next(err);
  }
};
