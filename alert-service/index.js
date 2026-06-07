const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let alertHistory = [];

app.post('/notify', (req, res) => {
  const newAlert = {
    id: Date.now(),
    guardName: req.body.guardName,
    zone: req.body.zone,
    signal: req.body.signal,
    message: req.body.message,
    time: new Date().toLocaleTimeString()
  };

  alertHistory.unshift(newAlert);

  if (alertHistory.length > 10) alertHistory.pop();

  console.log(`🚨 ALERT: ${newAlert.guardName} | Zone: ${newAlert.zone} | Signal: ${newAlert.signal}%`);
  res.status(200).json({ message: "Alert logged" });
});

app.get('/alerts', (req, res) => {
  res.status(200).json(alertHistory);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: "ok", alerts: alertHistory.length });
});

const PORT = 6001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`------------------------------------------`);
  console.log(`CampusGuard Alert Service running on :${PORT}`);
  console.log(`------------------------------------------`);
});
