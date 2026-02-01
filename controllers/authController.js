const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// REGISTER
exports.register = async (req, res) => { // Убрали next из аргументов, он тут не нужен
    try {
        const { email, password, role } = req.body;
        
        // Проверка: есть ли уже такой юзер
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'Пользователь с таким email уже существует' });
        }

        // Создаем нового (пароль захешируется сам в User.js)
        user = new User({ email, password, role: role || 'user' });
        await user.save();

        res.status(201).json({ message: "Пользователь успешно создан" });
    } catch (err) {
        console.error("Ошибка регистрации:", err);
        res.status(500).json({ error: err.message });
    }
};

// LOGIN
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Ищем пользователя
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Неверный email или пароль" });
        }

        // Проверяем пароль
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Неверный email или пароль" });
        }

        // Выдаем токен
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );

        res.json({ token, role: user.role });
    } catch (err) {
        console.error("Ошибка входа:", err);
        res.status(500).json({ error: err.message });
    }
};