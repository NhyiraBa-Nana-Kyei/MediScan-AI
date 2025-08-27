const express = require("express");
const fs = require("fs");
const path = require("path");
const ai = require("./logic");

const app = express();
app.use(express.static(__dirname));
app.use(express.json());

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.get("/verify", (req, res) => {
  try {
    const drugName = req.query.name.toLowerCase();
    const drugs = JSON.parse(fs.readFileSync("./drugs.json", 'utf8'));
    const found = drugs.find(d => d.name.toLowerCase() === drugName);
    res.json(found ? { found: true, ...found } : { found: false });
  } catch (error) {
    console.error('Error in verify endpoint:', error);
    res.status(500).json({ error: 'Failed to verify drug' });
  }
});

app.get("/interaction", (req, res) => {
  try {
    const { drugA, drugB } = req.query;
    const interactions = [
      {
        pair: ["paracetamol", "ibuprofen"],
        message: "Mild interaction. Monitor stomach discomfort."
      },
      {
        pair: ["amoxicillin", "ibuprofen"],
        message: "Safe combination, monitor for allergy."
      },
      {
        pair: ["aspirin", "ibuprofen"],
        message: "Avoid taking together. Increased risk of bleeding."
      },
      {
        pair: ["warfarin", "aspirin"],
        message: "Dangerous combination. High risk of bleeding."
      }
    ];
    const a = drugA.toLowerCase(), b = drugB.toLowerCase();
    const result = interactions.find(i => i.pair.includes(a) && i.pair.includes(b));
    res.json(result ? { found: true, message: result.message } : { found: false });
  } catch (error) {
    console.error('Error in interaction endpoint:', error);
    res.status(500).json({ error: 'Failed to check interaction' });
  }
});

app.get("/ai", (req, res) => {
  try {
    const name = req.query.name.toLowerCase();
    const advice = ai.getAdvice(name);
    res.json({ advice });
  } catch (error) {
    console.error('Error in AI endpoint:', error);
    res.status(500).json({ error: 'Failed to get AI advice' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 MediScan AI running on http://localhost:${PORT}`);
  console.log(`📱 Open your browser and navigate to the URL above`);
});
