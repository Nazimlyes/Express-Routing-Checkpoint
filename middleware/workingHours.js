module.exports = (req, res, next) => {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    return next();
  }
  res.status(503).send("<h1>Muscles DZ is closed. Open Mon-Fri, 9:00 to 17:00.</h1>");
};
