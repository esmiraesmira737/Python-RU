// ============================================================================
// Клиентский исполнитель Python 3 (на базе Skulpt) с поддержкой stdin и
// понятными пояснениями ошибок на русском языке
// ============================================================================

window.PythonRunner = (function () {
  function translateError(errText) {
    if (!errText) return 'Неизвестная ошибка выполнения.';
    let hint = '';
    if (errText.includes('SyntaxError')) {
      hint = 'Подсказка: проверьте двоеточия (:), скобки, кавычки или правильность написания ключевых слов.';
    } else if (errText.includes('IndentationError')) {
      hint = 'Подсказка: нарушены отступы (пробелы) в блоках if, for, while или def.';
    } else if (errText.includes('NameError')) {
      hint = 'Подсказка: переменная или функция используется до объявления, либо допущена опечатка в имени.';
    } else if (errText.includes('TypeError')) {
      hint = 'Подсказка: несовместимые типы данных (например, попытка сложить строку str и число int).';
    } else if (errText.includes('ValueError')) {
      hint = 'Подсказка: некорректное значение (например, попытка преобразовать буквы в число через int()).';
    } else if (errText.includes('ZeroDivisionError')) {
      hint = 'Подсказка: деление на ноль запрещено!';
    } else if (errText.includes('IndexError')) {
      hint = 'Подсказка: индекс вышел за пределы строки или списка.';
    }
    return hint ? `${errText}\n\n💡 ${hint}` : errText;
  }

  async function run(code, stdinText = '') {
    if (typeof Sk === 'undefined') {
      return {
        ok: false,
        output: '',
        error: 'Интерпретатор Python ещё не загрузился или отсутствует подключение к сети (CDN Skulpt).',
        timeMs: 0
      };
    }

    let outputBuffer = '';
    const stdinLines = (stdinText || '').replace(/\r\n/g, '\n').split('\n');
    let stdinIdx = 0;

    function builtinRead(filename) {
      if (Sk.builtinFiles === undefined || Sk.builtinFiles['files'][filename] === undefined) {
        throw new Error(`Файл не найден: '${filename}'`);
      }
      return Sk.builtinFiles['files'][filename];
    }

    function inputHandler(promptText) {
      if (stdinIdx < stdinLines.length && !(stdinLines.length === 1 && stdinLines[0] === '')) {
        const val = stdinLines[stdinIdx++];
        return val;
      }
      const entered = window.prompt(promptText || 'Введите значение для input():', '');
      return entered === null ? '' : entered;
    }

    Sk.configure({
      output: function (text) {
        outputBuffer += text;
      },
      read: builtinRead,
      inputfun: inputHandler,
      inputfunTakesPrompt: true,
      __future__: Sk.python3,
      execLimit: 6000 // защита от бесконечных циклов (6 сек)
    });

    const t0 = performance.now();
    try {
      await Sk.misceval.asyncToPromise(function () {
        return Sk.importMainWithBody('<stdin>', false, code, true);
      });
      const t1 = performance.now();
      return {
        ok: true,
        output: outputBuffer,
        error: '',
        timeMs: Math.round(t1 - t0)
      };
    } catch (err) {
      const t1 = performance.now();
      return {
        ok: false,
        output: outputBuffer,
        error: translateError(err.toString()),
        timeMs: Math.round(t1 - t0)
      };
    }
  }

  return { run };
})();
