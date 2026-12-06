const Project = require('../models/Project');

exports.getAll = async (req, res) => {
  const projects = await Project.find().populate('owner', 'name email');
  res.json(projects);
};

exports.getOne = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
};

exports.create = async (req, res) => {
  const { title, description, techStack, link, imageUrl } = req.body;
  if (!title || !description)
    return res.status(400).json({ message: 'Title and description are required' });

  const project = await Project.create({
    title, description, techStack, link, imageUrl,
    owner: req.user._id
  });
  res.status(201).json(project);
};

exports.update = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (project.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin')
    return res.status(403).json({ message: 'Not allowed' });

  const updated = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true
  });
  res.json(updated);
};

exports.remove = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (project.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin')
    return res.status(403).json({ message: 'Not allowed' });

  await project.deleteOne();
  res.json({ message: 'Project deleted' });
};