#!/usr/bin/env node
/* Генерирует content.js из content.json.
   Netlify запускает этот файл автоматически при каждой публикации. */
const fs = require('fs');
const path = require('path');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'content.json'), 'utf8'));
const banner = '/* ФАЙЛ СГЕНЕРИРОВАН АВТОМАТИЧЕСКИ ИЗ content.json. НЕ РЕДАКТИРУЙТЕ ВРУЧНУЮ. */\n';
fs.writeFileSync(path.join(__dirname, 'content.js'), banner + 'window.SITE = ' + JSON.stringify(data, null, 2) + ';\n');
console.log('content.js сгенерирован из content.json');
