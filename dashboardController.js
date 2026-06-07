const db = require('../config/db');

exports.addIssue = async (req, res) => {

  console.log("\n=== ISSUE SUBMITTED ===");
  console.log(req.body);

  const { type, severity, description } = req.body;

  await db.query(
    'INSERT INTO issues(type,severity,description) VALUES(?,?,?)',
    [type, severity, description]
  );

  console.log("Issue saved to MySQL successfully");

  res.json({
    message: 'Issue submitted successfully'
  });
};

exports.getIssues = async (req, res) => {

  const [rows] = await db.query(
    'SELECT * FROM issues'
  );

  console.log(`Fetched ${rows.length} issues from database`);

  res.json(rows);
};

exports.addMood = async (req, res) => {

  console.log("\n=== MOOD SUBMITTED ===");
  console.log(req.body);

  const { mood } = req.body;

  await db.query(
    'INSERT INTO moods(mood) VALUES(?)',
    [mood]
  );

  console.log("Mood saved to MySQL successfully");

  res.json({
    message: 'Mood saved successfully'
  });
};

exports.getMoods = async (req, res) => {

  const [rows] = await db.query(
    'SELECT * FROM moods'
  );

  console.log(`Fetched ${rows.length} moods from database`);

  res.json(rows);
};