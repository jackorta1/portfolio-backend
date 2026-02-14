const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String },
  completion: { type: Date },
  description: { type: String }
});

module.exports = mongoose.model('Project', projectSchema);
