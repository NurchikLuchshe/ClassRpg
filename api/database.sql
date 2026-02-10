-- SQL структура для таблицы students
-- База данных: SQLite (можно легко адаптировать под MySQL/PostgreSQL)

CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    scores INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Индекс для быстрого поиска по ID
CREATE INDEX IF NOT EXISTS idx_student_id ON students(id);

-- Триггер для автоматического обновления updated_at
CREATE TRIGGER IF NOT EXISTS update_student_timestamp 
AFTER UPDATE ON students
BEGIN
    UPDATE students SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;

-- Тестовые данные (опционально)
INSERT INTO students (full_name, scores) VALUES 
    ('Иванов Иван Иванович', 500),
    ('Петрова Мария Сергеевна', 350),
    ('Сидоров Алексей Дмитриевич', 720);
