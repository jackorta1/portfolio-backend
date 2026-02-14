const Project = require('../models/project');

// POST - Add new project
exports.add = async (req, res, next) => {
  try {
    const project = new Project(req.body);
    const saved = await project.save();
    res.status(201).json({
      success: true,
      message: 'Project added successfully.',
      data: {
        title: saved.title,
        completion: saved.completion,
        description: saved.description,
        id: saved._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// GET - Get all projects
exports.getAll = async (req, res, next) => {
  try {
    const projects = await Project.find();
    res.json({
      success: true,
      message: 'Projects list retrieved successfully.',
      data: projects.map(proj => ({
        title: proj.title,
        completion: proj.completion,
        description: proj.description,
        id: proj._id
      }))
    });
  } catch (err) {
    next(err);
  }
};

// GET - Get project by ID
exports.getById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    res.json({
      success: true,
      message: 'Project retrieved successfully.',
      data: {
        title: project.title,
        completion: project.completion,
        description: project.description,
        id: project._id
      }
    });
  } catch (err) {
    next(err);
  }
};

// PUT - Update project by ID
exports.update = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    res.json({
      success: true,
      message: 'Project updated successfully.'
    });
  } catch (err) {
    next(err);
  }
};

// DELETE - Remove project by ID
exports.remove = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    res.json({
      success: true,
      message: 'Project deleted successfully.'
    });
  } catch (err) {
    next(err);
  }
};
