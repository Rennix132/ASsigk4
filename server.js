const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const path = require('path');
const Property = require('./models/Property'); 

dotenv.config();

const app = express();

// 2. Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); 

// 3. Подключение к БД и Автозаполнение
mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('✅ База данных подключена успешно');
        
        const count = await Property.countDocuments();
        if (count === 0) {
            const demoData = [
                { title: "Esentai Tower Apartment", price: 1200000, location: "Almaty", description: "Elite residence" },
                { title: "Modern Villa in Mountains", price: 850000, location: "Medeu District", description: "Fresh air and luxury" },
                { title: "Astana Expo Studio", price: 95000, location: "Astana", description: "Modern studio near Expo" },
                { title: "Family House", price: 320000, location: "Kaskelen", description: "Quiet and cozy" },
                { title: "Loft Office", price: 500000, location: "Almaty, Center", description: "Perfect for IT teams" }
            ];
            await Property.insertMany(demoData);
            console.log("🏠 5 тестовых зданий успешно добавлены в базу!");
        }
    })
    .catch(err => console.error('❌ Ошибка подключения к БД:', err));

// 4. Импорт роутов
const authRoutes = require('./routes/authRoutes');
const propertyRoutes = require('./routes/propertyRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

// 5. Использование роутов
app.use('/api/auth', authRoutes);     
app.use('/api/properties', propertyRoutes); 
app.use('/api/bookings', bookingRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'register.html'));
});

// 6. Запуск сервера
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
    console.log(`🏠 Фронтенд доступен по адресу: http://localhost:${PORT}`);
});