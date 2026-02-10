# ClassRPG API - Документация

API для интеграции ClassRPG с внешними приложениями (например, магазин бонусов).

## 🚀 Быстрый старт

### 1. Установка зависимостей
```bash
cd api
npm install
```

### 2. Запуск сервера
```bash
npm start
```

Сервер запустится на `http://localhost:3000`

### 3. Для разработки (с автоперезагрузкой)
```bash
npm run dev
```

## 📡 API Endpoints

### 1. GET /api/student/:id
Получить данные ученика по ID

**URL:** `http://localhost:3000/api/student/123`

**Метод:** `GET`

**Пример ответа:**
```json
{
  "student_id": 123,
  "full_name": "Иванов Иван Иванович",
  "scores": 500
}
```

**Коды ошибок:**
- `404` - Ученик не найден
- `400` - Неверный формат ID
- `500` - Внутренняя ошибка сервера

---

### 2. PATCH /api/student/:id/scores
Обновить баллы ученика

**URL:** `http://localhost:3000/api/student/123/scores`

**Метод:** `PATCH`

**Тело запроса:**
```json
{
  "scores": 750
}
```

**Пример ответа:**
```json
{
  "success": true,
  "message": "Баллы успешно обновлены",
  "student": {
    "student_id": 123,
    "full_name": "Иванов Иван Иванович",
    "scores": 750
  }
}
```

**Коды ошибок:**
- `404` - Ученик не найден
- `400` - Неверные данные (отсутствует поле scores или неверный тип)
- `500` - Внутренняя ошибка сервера

---

### 3. GET /health
Проверка работоспособности сервера

**URL:** `http://localhost:3000/health`

**Ответ:**
```json
{
  "status": "OK",
  "timestamp": "2026-01-02T08:39:50.123Z"
}
```

## 🗄️ База данных

API использует SQLite (файл `students.db` создается автоматически).

### Структура таблицы students:
```sql
CREATE TABLE students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    scores INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Инициализация БД вручную (опционально):
```bash
sqlite3 students.db < database.sql
```

## 🔧 Примеры использования

### cURL
```bash
# Получить ученика
curl http://localhost:3000/api/student/1

# Обновить баллы
curl -X PATCH http://localhost:3000/api/student/1/scores \
  -H "Content-Type: application/json" \
  -d '{"scores": 600}'
```

### JavaScript (fetch)
```javascript
// Получить данные ученика
const response = await fetch('http://localhost:3000/api/student/123');
const data = await response.json();
console.log(data);

// Обновить баллы
const updateResponse = await fetch('http://localhost:3000/api/student/123/scores', {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ scores: 750 })
});
const result = await updateResponse.json();
console.log(result);
```

### Python (requests)
```python
import requests

# Получить ученика
response = requests.get('http://localhost:3000/api/student/123')
print(response.json())

# Обновить баллы
response = requests.patch(
    'http://localhost:3000/api/student/123/scores',
    json={'scores': 750}
)
print(response.json())
```

## 🌐 Deployment

Для production рекомендуется:
1. Использовать PostgreSQL/MySQL вместо SQLite
2. Добавить аутентификацию (API ключи)
3. Настроить HTTPS
4. Использовать PM2 для управления процессом

## 📝 Лицензия

MIT
