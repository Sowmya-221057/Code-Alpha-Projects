const validateEvent = (req, res, next) => {
  const { title, description, date, location, availableSeats } = req.body;

  if (
    !title ||
    !description ||
    !date ||
    !location ||
    availableSeats === undefined
  ) {
    return res.status(400).json({
      message: "All event fields are required",
    });
  }

  if (Number(availableSeats) < 1) {
    return res.status(400).json({
      message: "Available seats must be at least 1",
    });
  }

  if (isNaN(Date.parse(date))) {
    return res.status(400).json({
      message: "Invalid event date",
    });
  }

  next();
};

module.exports = validateEvent;
