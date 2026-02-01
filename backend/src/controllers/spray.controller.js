const sprayService = require("../services/spray.service");

exports.applySpray = (req, res) => {
  const { plantId, infection, sprayLevel, mode } = req.body;

  if (!plantId || sprayLevel == null) {
    return res.status(400).json({
      success: false,
      error: "Invalid request data",
    });
  }

  const log = sprayService.processSpray({
    plantId,
    infection,
    sprayLevel,
    mode,
  });

  res.status(201).json({
    success: true,
    message: "Treatment successfully applied",
    data: log,
  });
};

exports.getSprayLogs = (req, res) => {
  res.json({
    success: true,
    count: sprayService.getLogs().length,
    data: sprayService.getLogs(),
  });
};
