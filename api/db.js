const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Путь к файлу базы данных
const DB_PATH = path.join(__dirname, 'students.db');

// Создание подключения к БД
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error('❌ Ошибка подключения к БД:', err.message);
    } else {
        console.log('✅ Подключено к SQLite базе данных');
        initDatabase();
    }
});

// Инициализация таблиц
function initDatabase() {
    db.run(`
        CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            scores INTEGER DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `, (err) => {
        if (err) {
            console.error('❌ Ошибка создания таблицы:', err.message);
        } else {
            console.log('✅ Таблица students готова');
        }
    });
}

// Получить ученика по ID
function getStudentById(id) {
    return new Promise((resolve, reject) => {
        db.get('SELECT * FROM students WHERE id = ?', [id], (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
}

// Обновить баллы ученика
function updateStudentScores(id, scores) {
    return new Promise((resolve, reject) => {
        db.run(
            'UPDATE students SET scores = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            [scores, id],
            function (err) {
                if (err) reject(err);
                else resolve({ changes: this.changes });
            }
        );
    });
}

// Создать нового ученика (опционально, для расширения API)
function createStudent(full_name, scores = 0) {
    return new Promise((resolve, reject) => {
        db.run(
            'INSERT INTO students (full_name, scores) VALUES (?, ?)',
            [full_name, scores],
            function (err) {
                if (err) reject(err);
                else resolve({ id: this.lastID });
            }
        );
    });
}

module.exports = {
    db,
    getStudentById,
    updateStudentScores,
    createStudent
};
