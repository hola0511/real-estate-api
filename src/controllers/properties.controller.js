const propertyService = require("../services/properties.service");

const getAll = async (req, res, next) => {
  try {
    const result = await propertyService.getAllProperties(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const property = await propertyService.getPropertyById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.json(property);
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    const property = await propertyService.createProperty(req.body);
    res.status(201).json(property);
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const existing = await propertyService.getPropertyById(req.params.id);

    if (!existing) {
      return res.status(404).json({ message: "Property not found" });
    }

    const property = await propertyService.updateProperty(req.params.id, req.body);
    res.json(property);
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const existing = await propertyService.getPropertyById(req.params.id);

    if (!existing) {
      return res.status(404).json({ message: "Property not found" });
    }

    await propertyService.deleteProperty(req.params.id);
    res.json({ message: "Property deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};