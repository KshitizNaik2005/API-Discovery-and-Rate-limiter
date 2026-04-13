function getHealth(req, res) {
  res.json({
    status: "OK",
    server: "Running",
    ml: "Connected"
  });
}

module.exports = {
  getHealth
};