const { logInfo } = require("../utils/logger");

let sprayLogs = [];

exports.processSpray = ({ plantId, infection, sprayLevel, mode }) => {
  const effectiveness = Math.min(100, sprayLevel * 1.2);
  const remainingInfection = Math.max(0, infection - effectiveness);

  const log = {
    plantId,
    mode,
    sprayLevel,
    effectiveness: `${effectiveness.toFixed(1)}%`,
    remainingInfection: `${remainingInfection.toFixed(1)}%`,
    timestamp: new Date().toISOString(),
  };

  sprayLogs.push(log);

  logInfo(`Spray applied to Plant ${plantId}`);

  return log;
};

exports.getLogs = () => sprayLogs;
