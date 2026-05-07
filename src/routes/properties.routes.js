const express = require("express");

const propertiesController = require("../controllers/properties.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");

const {
  createPropertySchema,
  updatePropertySchema,
  idParamSchema,
  queryPropertySchema
} = require("../schemas/property.schema");

const router = express.Router();

router.get("/", validate(queryPropertySchema), propertiesController.getAll);

router.get("/:id", validate(idParamSchema), propertiesController.getById);

router.post(
  "/",
  authMiddleware,
  validate(createPropertySchema),
  propertiesController.create
);

router.put(
  "/:id",
  authMiddleware,
  validate(updatePropertySchema),
  propertiesController.update
);

router.delete(
  "/:id",
  authMiddleware,
  validate(idParamSchema),
  propertiesController.remove
);

module.exports = router;