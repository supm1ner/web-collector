# Web Collector

Скрипт для сбора информации об устройстве пользователя. Определяет модель телефона, браузер, ОС, железо, геолокацию, куки и другие параметры.

## Возможности

- Определение точной модели телефона (Android/iPhone)
- Сбор IP, геолокации, браузера, ОС, разрешения экрана
- Информация о CPU, GPU, RAM, батарее
- WebRTC локальный IP
- Canvas fingerprint
- Отправка данных в Telegram бот
- Экспорт в JSON

## Использование

Откройте `collector.html` в браузере.

Настройка Telegram (в `collector.html`):
```js
const BOT_TOKEN = "YOUR_BOT_TOKEN";
const CHAT_ID   = "YOUR_CHAT_ID";
```

## Структура

- `collector.html` — основной скрипт сбора
- `test_collector.html` — тестовая страница
- `phone_test.html` — тест определения телефона
- `test_functionality.js` — тесты функциональности
- `start.sh` / `start.bat` — запуск сервера
