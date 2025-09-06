const Service = require('../models/Service');

exports.getServices = async (req, res) => {
  const services = await Service.find().sort({ createdAt: -1 });
  res.json(services);
};

exports.createService = async (req, res) => {
  const { title, image, description, content } = req.body;
  const service = new Service({ title, image, description, content });
  await service.save();
  res.status(201).json(service);
};

exports.deleteService = async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.json({ message: 'Service deleted' });
};
