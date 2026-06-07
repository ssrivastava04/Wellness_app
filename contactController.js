const db = require('../config/db');

const contact = async (req, res) => {
  try {

    console.log("=== CONTACT FORM SUBMITTED ===");
    console.log(req.body);

    const { name, mobile, email, message } = req.body;

    await db.query(
      'INSERT INTO contacts(name, mobile, email, message) VALUES (?, ?, ?, ?)',
      [name, mobile, email, message]
    );

    console.log("Contact saved to MySQL:");
    console.log({
      name,
      mobile,
      email,
      message
    });

    res.status(200).json({
      success: true,
      message: 'Message submitted successfully'
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};

module.exports = { contact };