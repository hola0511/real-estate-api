const { z } = require("zod");

const createPropertySchema = z.object({
  body: z.object({
    title: z.string().min(1, "Title is required"),
    price: z.number().positive("Price must be a positive number"),
    location: z.string().min(1, "Location is required"),
    available: z.boolean()
  })
});

const updatePropertySchema = z.object({
  body: z.object({
    title: z.string().min(1).optional(),
    price: z.number().positive().optional(),
    location: z.string().min(1).optional(),
    available: z.boolean().optional()
  }),
  params: z.object({
    id: z.coerce.number().int().positive()
  })
});

const idParamSchema = z.object({
  params: z.object({
    id: z.coerce.number().int().positive()
  })
});

const queryPropertySchema = z.object({
  query: z.object({
    location: z.string().optional(),
    minPrice: z.coerce.number().optional(),
    maxPrice: z.coerce.number().optional(),
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().default(10)
  })
});

module.exports = {
  createPropertySchema,
  updatePropertySchema,
  idParamSchema,
  queryPropertySchema
};