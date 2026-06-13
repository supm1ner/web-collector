#!/bin/bash

echo "========================================"
echo "  ЗАПУСК РАСШИРЕННОГО КОЛЛЕКТОРА ДАННЫХ"
echo "========================================"
echo ""
echo "Выберите вариант запуска:"
echo ""
echo "1. Открыть test_collector.html (рекомендуется)"
echo "2. Открыть collector.html напрямую"
echo "3. Запустить локальный сервер"
echo "4. Показать документацию"
echo "5. Выход"
echo ""
read -p "Введите номер [1-5]: " choice

case $choice in
    1)
        if command -v xdg-open &> /dev/null; then
            xdg-open test_collector.html
        elif command -v open &> /dev/null; then
            open test_collector.html
        else
            echo "Не удалось открыть браузер. Откройте test_collector.html вручную."
        fi
        echo "Открываю test_collector.html..."
        ;;
    2)
        if command -v xdg-open &> /dev/null; then
            xdg-open collector.html
        elif command -v open &> /dev/null; then
            open collector.html
        else
            echo "Не удалось открыть браузер. Откройте collector.html вручную."
        fi
        echo "Открываю collector.html..."
        ;;
    3)
        echo ""
        echo "Для запуска локального сервера:"
        echo "1. Установите Node.js если нет: https://nodejs.org/"
        echo "2. Выполните: npm start"
        echo "3. Или: npx serve ."
        echo "4. Или с Python: python -m http.server 8000"
        echo ""
        read -p "Нажмите Enter для продолжения..."
        ;;
    4)
        if command -v xdg-open &> /dev/null; then
            xdg-open README.md
        elif command -v open &> /dev/null; then
            open README.md
        else
            echo "Не удалось открыть документацию. Откройте README.md вручную."
        fi
        echo "Открываю документацию..."
        ;;
    5)
        echo "Выход..."
        ;;
    *)
        echo "Неверный выбор"
        ;;
esac