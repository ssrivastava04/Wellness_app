const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {

    try {

        console.log("=== NEW REGISTRATION ===");
        console.log(req.body);


        const { name, email, password } = req.body;

        const [user] = await db.query(
            'SELECT * FROM users WHERE email=?',
            [email]
        );

        if (user.length > 0) {
            return res.status(400).json({
                message: 'User already exists'
            });
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        await db.query(
            'INSERT INTO users(name,email,password) VALUES(?,?,?)',
            [name, email, hashedPassword]
        );

        res.status(201).json({
            message: 'Registration Successful'
        });

    } catch (err) {
        res.status(500).json(err);
    }
};

exports.login = async (req, res) => {

    try {

        console.log("=== LOGIN ATTEMPT ===");
        console.log(req.body);

        

        const { email, password } = req.body;

        const [user] = await db.query(
            'SELECT * FROM users WHERE email=?',
            [email]
        );

        if (user.length === 0) {
            return res.status(400).json({
                message: 'User not found'
            });
        }

        const validPassword =
            await bcrypt.compare(
                password,
                user[0].password
            );

        if (!validPassword) {
            return res.status(400).json({
                message: 'Invalid Password'
            });
        }

        const token = jwt.sign(
            { id: user[0].id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
    message: "Login Successful",
    token,
    user: {
        id: user[0].id,
        name: user[0].name,
        email: user[0].email
    }
});
    } catch (err) {
        res.status(500).json(err);
    }
};