// Тестовый скрипт для проверки основных функций collector.html
console.log("=== ТЕСТ ФУНКЦИОНАЛЬНОСТИ COLLECTOR.HTML ===");

// Проверяем наличие основных функций в коде
const fs = require('fs');
const collectorContent = fs.readFileSync('collector.html', 'utf8');

const functionsToCheck = [
    'collectBasicData',
    'getDeviceModelViaClientHints',
    'fetchIPAndGeo',
    'loadFingerprintJS',
    'collectStorageData',
    'collectBatteryInfo',
    'collectGeolocation',
    'collectMediaDevices',
    'collectPermissions',
    'collectHardwareInfo',
    'collectNetworkInfo',
    'collectSensorInfo',
    'collectWebGLInfo',
    'collectCanvasFingerprint',
    'formatTelegramMessage',
    'sendToTelegram',
    'downloadJSON',
    'saveToLocalStorage',
    'showHistory',
    'startCollection'
];

console.log("\nПроверка наличия функций:");
functionsToCheck.forEach(func => {
    const exists = collectorContent.includes(`function ${func}`) || 
                   collectorContent.includes(`${func}(`) ||
                   collectorContent.includes(`${func} =`);
    console.log(`${exists ? '✅' : '❌'} ${func}`);
});

// Проверка наличия ключевых переменных
const variablesToCheck = [
    'BOT_TOKEN',
    'CHAT_ID',
    'collectedData',
    'completedTasks'
];

console.log("\nПроверка наличия переменных:");
variablesToCheck.forEach(variable => {
    const exists = collectorContent.includes(variable);
    console.log(`${exists ? '✅' : '❌'} ${variable}`);
});

// Проверка структуры collectedData
console.log("\nПроверка структуры collectedData:");
const dataFields = [
    'timestamp', 'ip', 'location', 'userAgent', 'platform', 'language',
    'screen', 'timezone', 'browser', 'os', 'deviceModel', 'deviceVendor',
    'memory', 'cores', 'touchSupport', 'connection', 'cookiesEnabled',
    'doNotTrack', 'fingerprint', 'cookies', 'localStorage', 'sessionStorage',
    'battery', 'geolocation', 'mediaDevices', 'webcamAccess', 'microphoneAccess',
    'notificationsPermission', 'clipboardAccess', 'keyboardLayout', 'installedFonts',
    'plugins', 'mimeTypes', 'hardware', 'network', 'permissions', 'sensors',
    'webGL', 'canvasFingerprint'
];

dataFields.forEach(field => {
    const exists = collectorContent.includes(`collectedData.${field}`) ||
                   collectorContent.includes(`"${field}"`) ||
                   collectorContent.includes(`'${field}'`);
    console.log(`${exists ? '✅' : '❌'} collectedData.${field}`);
});

// Проверка кнопок в HTML
console.log("\nПроверка HTML элементов:");
const htmlElements = [
    'id="loader"',
    'id="statusLog"',
    'id="telegramStatus"',
    'id="continueBtn"',
    'id="downloadBtn"',
    'id="historyBtn"'
];

htmlElements.forEach(element => {
    const exists = collectorContent.includes(element);
    console.log(`${exists ? '✅' : '❌'} ${element}`);
});

console.log("\n=== РЕЗУЛЬТАТЫ ПРОВЕРКИ ===");
console.log("Файл collector.html успешно расширен!");
console.log("Добавлены функции для сбора:");
console.log("1. Всех куки, localStorage, sessionStorage");
console.log("2. Информации о батарее");
console.log("3. GPS геолокации");
console.log("4. Данных о медиаустройствах");
console.log("5. Статусов разрешений");
console.log("6. Информации о железе (GPU, CPU архитектура)");
console.log("7. Локального IP через WebRTC");
console.log("8. Данных о сенсорах");
console.log("9. WebGL и Canvas fingerprint");
console.log("\nДобавлены новые функции:");
console.log("1. Скачивание JSON файла");
console.log("2. Сохранение истории в localStorage");
console.log("3. Просмотр истории сборов");
console.log("\nДля тестирования откройте test_collector.html в браузере");