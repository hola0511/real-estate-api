const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const getAllProperties = async ({ location, minPrice, maxPrice, page = 1, limit = 10 }) => {
  page = Number(page) || 1;
  limit = Number(limit) || 10;

  const where = {};

  if (location) {
    where.location = {
      contains: location,
      mode: "insensitive"
    };
  }

  if (minPrice || maxPrice) {
    where.price = {};

    if (minPrice) where.price.gte = Number(minPrice);
    if (maxPrice) where.price.lte = Number(maxPrice);
  }

  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    prisma.property.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" }
    }),
    prisma.property.count({ where })
  ]);

  return {
    data,
    total,
    page,
    limit
  };
};

const getPropertyById = async (id) => {
  return prisma.property.findUnique({
    where: { id: Number(id) }
  });
};

const createProperty = async (data) => {
  return prisma.property.create({ data });
};

const updateProperty = async (id, data) => {
  return prisma.property.update({
    where: { id: Number(id) },
    data
  });
};

const deleteProperty = async (id) => {
  return prisma.property.delete({
    where: { id: Number(id) }
  });
};

module.exports = {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty
};