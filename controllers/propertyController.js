const Property = require('../models/Property');

// 1. GET: Получить все
exports.getAllProperties = async (req, res) => {
    try {
        const properties = await Property.find();
        res.json(properties);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 2. GET: Получить один (ВАЖНО: Эта функция должна быть!)
exports.getPropertyById = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) return res.status(404).json({ message: 'Объект не найден' });
        res.json(property);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// 3. POST: Создать
exports.createProperty = async (req, res) => {
    try {
        // Добавляем автора, если пользователь залогинен
        const propertyData = { ...req.body, author: req.user ? req.user.id : null };
        const property = await Property.create(propertyData);
        res.status(201).json(property);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// 4. PUT: Обновить
exports.updateProperty = async (req, res) => {
    try {
        const property = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(property);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// 5. DELETE: Удалить
exports.deleteProperty = async (req, res) => {
    try {
        await Property.findByIdAndDelete(req.params.id);
        res.json({ message: 'Объект удален' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};