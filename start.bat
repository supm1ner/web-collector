@echo off
echo ========================================
echo   ЗАПУСК РАСШИРЕННОГО КОЛЛЕКТОРА ДАННЫХ
echo ========================================
echo.
echo Выберите вариант запуска:
echo.
echo 1. Открыть test_collector.html (рекомендуется)
echo 2. Открыть collector.html напрямую
echo 3. Запустить локальный сервер
echo 4. Показать документацию
echo 5. Выход
echo.
set /p choice="Введите номер [1-5]: "

if "%choice%"=="1" (
    start test_collector.html
    echo Открываю test_collector.html...
) else if "%choice%"=="2" (
    start collector.html
    echo Открываю collector.html...
) else if "%choice%"=="3" (
    echo.
    echo Для запуска локального сервера:
    echo 1. Установите Node.js если нет
    echo 2. Выполните: npm start
    echo 3. Или: npx serve .
    echo.
    pause
) else if "%choice%"=="4" (
    start README.md
    echo Открываю документацию...
) else if "%choice%"=="5" (
    echo Выход...
) else (
    echo Неверный выбор
    pause
)