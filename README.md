# herdr-catch

Мінімальний мод для Herdr Desktop. Cmd‑Click по розпізнаному локальному шляху до `.md` відкриває Markdown в окремій вкладці або в правому спліті. Ctrl‑Click виконує ту саму дію на інших платформах. Розширення перевіряється без урахування регістру.

У **Settings → Look → Open Markdown links in** вибери **New tab** або **Split right**. Вибір зберігається для поточного layout. Початкове значення — **New tab**. Якщо вихідний термінал не має власної панелі, Markdown відкриється у вкладці.

## Як це працює

- `mod.json` реєструє правило `kind: "file"` для `.md`. Herdr сам знаходить посилання під курсором і передає його в `handleLink({ link, source })`. Це публічний API з Herdr Desktop 0.1.17.
- `link.js` бере перевірений `link.path` і викликає `tab.new` у просторі вихідного термінала або `pane.split` поруч із його панеллю. Результат `"handled"` зупиняє обробку кліка. Якщо шлях відсутній, `"pass"` передає подію далі.
- `main.js` отримує шлях із Herdr `props()`, читає файл через `readTextFile` і показує його через нативний GPUI `TextView.markdown`. Перегляд підтримує прокручування й виділення тексту. Потрібен лише Herdr Desktop, без стороннього рендерера чи інструментів з npm.

## Межі прототипу

Herdr може передати абсолютний шлях, відносний шлях із каталогом (`./notes.md`, `docs/notes.md`) або розпізнаний локальний `file://` URI. Окреме `notes.md` без каталогу API пропускає. Підтримуються файли UTF‑8 розміром до 1 МіБ. Позиція в діагностичному посиланні (`./notes.md:12`) доступна від Herdr, перегляд починається з початку файла.

Для віддалених терміналів Herdr передає `link.path: null`. Підтримка таких файлів потребуватиме розв’язання шляху на машині з `source.machine` та читання через `readTextFile(path, { on })`. Інші формати можна додавати окремими правилами в `mod.json` із власним рендерером за потреби.

## Увімкнення

1. Скопіюй теку `mods/herdr-catch/` із репозиторію до `~/.config/herdr-app/mods/`.
2. Зроби копію поточного вбудованого layout командою `layout.clone` і користуйся копією. Herdr додає щойно знайдений мод до активного персонального layout. Якщо потрібно увімкнути мод вручну, додай `"herdr-catch"` до кореневого масиву `link_handlers` у JSON цього layout.
3. У кореневий об’єкт `options` цього layout додай налаштування нижче.

   ```json
   "herdr_catch_open_in": {
     "kind": "choice",
     "label": "Open Markdown links in",
     "default": "tab",
     "choices": [
       { "value": "tab", "label": "New tab" },
       { "value": "split", "label": "Split right" }
     ]
   }
   ```

4. Виведи в терміналі абсолютний шлях до цього README й натисни на нього з Cmd. Файл має відкритися у вкладці `README.md` або в спліті, залежно від налаштування.

## Джерела

- [Herdr Mods, розділ Terminal link handlers](https://github.com/herdrdev/herdr-app/blob/5878172fc3ce423b9a24140d667a6c0a86eb33f5/defaults/AGENTS.md#terminal-link-handlers)
- [API модуля `herdr`](https://github.com/herdrdev/herdr-app/blob/5878172fc3ce423b9a24140d667a6c0a86eb33f5/defaults/herdr.d.ts)
- [Команда `tab.new`](https://github.com/herdrdev/herdr-app/blob/5878172fc3ce423b9a24140d667a6c0a86eb33f5/docs/commands.md#tabnew)
