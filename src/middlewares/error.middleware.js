const errorMiddleware = (error, req, res, next) => {
  console.error(error);

  if (error.code === "P2025") {
    return res.status(404).json({ message: "Resource not found" });
  }

  res.status(500).json({
    message: "Internal server error"
  });
};

module.exports = errorMiddleware;