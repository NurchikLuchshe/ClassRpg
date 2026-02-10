const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { getStudentById, updateStudentScores } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Разрешить запросы с других доменов
app.use(express.json()); // Парсинг JSON в теле запроса

// ==================== ROUTES ====================

// Главная страница (документация API)
app.get('/', (req, res) => {
    res.json({
        message: 'ClassRPG API - Интеграция с внешними приложениями',
        version: '1.0.0',
        endpoints: {
            'GET /api/student/:id': 'Получить данные ученика по ID',
            'PATCH /api/student/:id/scores': 'Обновить баллы ученика (тело: { "scores": 500 })',
            'GET /health': 'Проверка работоспособности сервера'
        },
        example_response: {
            student_id: 123,
            full_name: 'Иванов Иван Иванович',
            scores: 500
        }
    });
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// GET /api/student/:id - Получить данные ученика
app.get('/api/student/:id', async (req, res) => {
    try {
        const studentId = parseInt(req.params.id);

        if (isNaN(studentId)) {
            return res.status(400).json({
                error: 'Неверный формат ID',
                message: 'ID должен быть числом'
            });
        }

        const student = await getStudentById(studentId);

        if (!student) {
            return res.status(404).json({
                error: 'Ученик не найден',
                message: `Ученик с ID ${studentId} не существует`
            });
        }

        // Формат ответа согласно требованиям
        res.json({
            student_id: student.id,
            full_name: student.full_name,
            scores: student.scores
        });

    } catch (error) {
        console.error('Ошибка при получении ученика:', error);
        res.status(500).json({
            error: 'Внутренняя ошибка сервера',
            message: error.message
        });
    }
});

// PATCH /api/student/:id/scores - Обновить баллы ученика
app.patch('/api/student/:id/scores', async (req, res) => {
    try {
        const studentId = parseInt(req.params.id);
        const { scores } = req.body;

        // Валидация
        if (isNaN(studentId)) {
            return res.status(400).json({
                error: 'Неверный формат ID',
                message: 'ID должен быть числом'
            });
        }

        if (scores === undefined || typeof scores !== 'number') {
            return res.status(400).json({
                error: 'Неверные данные',
                message: 'Поле "scores" обязательно и должно быть числом'
            });
        }

        // Проверка существования ученика
        const student = await getStudentById(studentId);
        if (!student) {
            return res.status(404).json({
                error: 'Ученик не найден',
                message: `Ученик с ID ${studentId} не существует`
            });
        }

        // Обновление баллов
        await updateStudentScores(studentId, scores);

        // Получить обновленные данные
        const updatedStudent = await getStudentById(studentId);

        res.json({
            success: true,
            message: 'Баллы успешно обновлены',
            student: {
                student_id: updatedStudent.id,
                full_name: updatedStudent.full_name,
                scores: updatedStudent.scores
            }
        });

    } catch (error) {
        console.error('Ошибка при обновлении баллов:', error);
        res.status(500).json({
            error: 'Внутренняя ошибка сервера',
            message: error.message
        });
    }
});

// 404 для несуществующих маршрутов
app.use((req, res) => {
    res.status(404).json({
        error: 'Маршрут не найден',
        message: `Маршрут ${req.method} ${req.path} не существует`
    });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║   🚀 ClassRPG API Server               ║
║   📡 Порт: ${PORT}                        ║
║   🌐 URL: http://localhost:${PORT}       ║
╚════════════════════════════════════════╝
    `);
});
