// ============================================================================
// Модули учебной программы: Информатика 11 класс (Азербайджан) и ГЭЦ (DİM)
// ============================================================================

window.CURRICULUM_MODULES = [
  {
    id: 'module-1',
    number: '01',
    title: 'Модуль 1: Основы Python и типы данных',
    subtitle: 'Переменные, базовые типы данных, арифметика, логика, ввод и вывод',
    estimatedTime: '25 мин',
    sections: [
      {
        title: '1. Переменные и основные типы данных',
        theory: `
          <p>В языке Python <strong>переменная</strong> — это именованная область памяти для хранения данных. Тип переменной определяется автоматически в момент присваивания значения (динамическая типизация).</p>
          <p>В программе информатики 11 класса и заданиях ГЭЦ используются 5 основных типов данных:</p>
          <ul>
            <li><code>int</code> — целые числа (например: <code>-15</code>, <code>0</code>, <code>2026</code>);</li>
            <li><code>float</code> — вещественные (дробные) числа с точкой (например: <code>3.14</code>, <code>-0.5</code>, <code>4.0</code>);</li>
            <li><code>str</code> — строки (текст в одинарных или двойных кавычках, например: <code>'Баку'</code>, <code>"Python"</code>);</li>
            <li><code>bool</code> — логический тип (принимает только два значения: <code>True</code> — истина, <code>False</code> — ложь);</li>
            <li><code>list</code> — списки, упорядоченные изменяемые наборы элементов в квадратных скобках (например: <code>[10, 20, 30]</code>).</li>
          </ul>
          <div class="callout warn">
            <strong>Важно для ГЭЦ:</strong> Результатом обычного деления <code>/</code> всегда является тип <code>float</code>, даже если числа делятся нацело (например, <code>8 / 2</code> даст <code>4.0</code>).
          </div>
        `,
        examples: [
          {
            title: 'Определение типов данных с помощью type()',
            code: `a = 15
b = 4.5
s = "Информатика"
flag = True
nums = [1, 2, 3, 4]

print(a, type(a))
print(b, type(b))
print(s, type(s))
print(flag, type(flag))
print(nums, type(nums))`
          }
        ]
      },
      {
        title: '2. Арифметические и логические операторы',
        theory: `
          <p>Особое внимание на экзаменах ГЭЦ (DİM) уделяется трём специальным арифметическим операциям:</p>
          <ul>
            <li><code>//</code> — <strong>целочисленное деление</strong> (отбрасывает дробную часть, округляя <em>вниз</em> до ближайшего целого: <code>17 // 5 == 3</code>, но <code>-17 // 5 == -4</code>);</li>
            <li><code>%</code> — <strong>остаток от деления</strong> (<code>17 % 5 == 2</code>, используется для проверки чётности <code>n % 2 == 0</code> и выделения цифр числа);</li>
            <li><code>**</code> — <strong>возведение в степень</strong> (<code>2 ** 5 == 32</code>, корень можно записать как <code>9 ** 0.5 == 3.0</code>).</li>
          </ul>
          <p><strong>Логические операторы</strong> (приоритет от высшего к низшему: <code>not</code> → <code>and</code> → <code>or</code>):</p>
          <ul>
            <li><code>and</code> (логическое И) — истинно, только если оба условия истинны;</li>
            <li><code>or</code> (логическое ИЛИ) — истинно, если хотя бы одно условие истинно;</li>
            <li><code>not</code> (логическое НЕ) — меняет истину на ложь и наоборот.</li>
          </ul>
        `,
        examples: [
          {
            title: 'Целочисленное деление, остаток, степень и логика',
            code: `x = 23
y = 5
print("Деление (/):", x / y)
print("Целая часть (//):", x // y)
print("Остаток (%):", x % y)
print("Степень (**):", 2 ** 6)

# Логические выражения
a = 10
print(a > 5 and a < 20)
print(a < 0 or a == 10)
print(not (a == 10))`
          }
        ]
      },
      {
        title: '3. Ввод input() и форматирование print(sep, end)',
        theory: `
          <p>Функция <code>input()</code> всегда считывает данные с клавиатуры в виде <strong>строки (<code>str</code>)</strong>. Чтобы работать с ними как с числами, необходимо выполнить преобразование: <code>int(input())</code> или <code>float(input())</code>.</p>
          <p>Функция <code>print()</code> имеет два важных параметра, которые часто проверяются в тестах ГЭЦ:</p>
          <ul>
            <li><code>sep</code> (separator) — разделитель между аргументами (по умолчанию пробел <code>' '</code>);</li>
            <li><code>end</code> — символ, выводимый в конце строки (по умолчанию перенос строки <code>'\\n'</code>).</li>
          </ul>
        `,
        examples: [
          {
            title: 'Параметры sep и end в print()',
            code: `print("А", "Б", "В", sep="-")
print(2026, 12, 2, sep=".")

print("Первая часть", end=" -> ")
print("Вторая часть")`,
            stdin: ''
          },
          {
            title: 'Ввод двух чисел и вычисление суммы',
            code: `a = int(input())
b = int(input())
print("Сумма:", a + b)`,
            stdin: '15\n27'
          }
        ]
      }
    ]
  },

  {
    id: 'module-2',
    number: '02',
    title: 'Модуль 2: Функции и методы',
    subtitle: 'Строгая классификация по программе ГЭЦ: числа, строки, общие функции и def',
    estimatedTime: '35 мин',
    sections: [
      {
        title: '1. Функции для работы с числами',
        theory: `
          <p>В заданиях ГЭЦ используются встроенные математические функции и модуль <code>math</code>:</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Функция</th><th>Назначение</th><th>Пример</th><th>Результат</th></tr>
              </thead>
              <tbody>
                <tr><td><code>abs(x)</code></td><td>Модуль числа</td><td><code>abs(-12)</code></td><td><code>12</code></td></tr>
                <tr><td><code>round(x, n)</code></td><td>Округление до <code>n</code> знаков</td><td><code>round(3.1415, 2)</code></td><td><code>3.14</code></td></tr>
                <tr><td><code>pow(a, b)</code></td><td>Возведение <code>a</code> в степень <code>b</code></td><td><code>pow(3, 4)</code></td><td><code>81</code></td></tr>
                <tr><td><code>max(...) / min(...)</code></td><td>Максимум / минимум</td><td><code>max(4, 9, 2)</code></td><td><code>9</code></td></tr>
                <tr><td><code>sum(seq)</code></td><td>Сумма элементов списка</td><td><code>sum([2, 5, 3])</code></td><td><code>10</code></td></tr>
                <tr><td><code>int(x) / float(x)</code></td><td>Приведение к целому / дробному</td><td><code>int(7.9)</code></td><td><code>7</code></td></tr>
                <tr><td><code>math.sqrt(x)</code></td><td>Квадратный корень (<code>import math</code>)</td><td><code>math.sqrt(49)</code></td><td><code>7.0</code></td></tr>
              </tbody>
            </table>
          </div>
        `,
        examples: [
          {
            title: 'Числовые функции и math.sqrt()',
            code: `import math

nums = [-5, 12, 7, 3]
print("Модуль -5:", abs(-5))
print("Округление:", round(5.678, 1))
print("Степень pow:", pow(2, 5))
print("Макс и мин:", max(nums), min(nums))
print("Сумма списка:", sum(nums))
print("Корень из 64:", math.sqrt(64))`
          }
        ]
      },
      {
        title: '2. Функции и методы для работы со строками',
        theory: `
          <p>Строка в Python — <strong>неизменяемый</strong> тип данных. Методы строк не меняют исходную строку, а возвращают новую!</p>
          <p><strong>Индексация и срезы <code>s[start:stop:step]</code>:</strong> нумерация слева направо начинается с <code>0</code>, справа налево — с <code>-1</code>. Правая граница <code>stop</code> в срез <strong>не включается</strong>.</p>
          <ul>
            <li><code>.upper()</code> / <code>.lower()</code> — все буквы заглавные / строчные;</li>
            <li><code>.capitalize()</code> — первая буква строки заглавная, остальные строчные;</li>
            <li><code>.title()</code> — каждое слово с заглавной буквы;</li>
            <li><code>.count(sub)</code> — количество вхождений подстроки;</li>
            <li><code>.find(sub)</code> — индекс первого вхождения (или <code>-1</code>, если не найдено);</li>
            <li><code>.replace(old, new)</code> — замена подстроки;</li>
            <li><code>.split(sep)</code> — разбивает строку в список по разделителю (по умолчанию пробелы);</li>
            <li><code>.join(list)</code> — соединяет список строк в одну строку через разделитель;</li>
            <li><code>.strip()</code> — удаляет пробелы в начале и конце строки;</li>
            <li><code>.isdigit()</code> / <code>.isalpha()</code> — проверяет, состоит ли строка только из цифр / только из букв.</li>
          </ul>
        `,
        examples: [
          {
            title: 'Методы строк, индексация и срезы',
            code: `s = "  баку и информатика  "
clean = s.strip()
print("strip:", clean)
print("title:", clean.title())
print("upper:", clean.upper())
print("count 'а':", clean.count("а"))
print("find 'инф':", clean.find("инф"))
print("replace:", clean.replace("баку", "Азербайджан"))

words = clean.split()
print("split:", words)
print("join:", "-".join(words))

text = "Python2026"
print("Срез [0:6]:", text[0:6])
print("Обратный срез [::-1]:", text[::-1])
print("isdigit:", "12345".isdigit(), "isalpha:", "Abc".isalpha())`
          }
        ]
      },
      {
        title: '3. Общие функции и операторы (строки, списки, числа)',
        theory: `
          <p>Эти функции и операторы универсальны и работают с разными коллекциями (строками, списками) и объектами:</p>
          <ul>
            <li><code>len(x)</code> — возвращает длину (количество символов в строке или элементов в списке);</li>
            <li><code>type(x)</code> — возвращает тип объекта;</li>
            <li><code>str(x)</code> — преобразует число или список в строку;</li>
            <li><code>sorted(x)</code> — возвращает <strong>новый</strong> отсортированный список (работает и со строками, и со списками);</li>
            <li><code>reversed(x)</code> — возвращает обратный итератор (обычно используют <code>list(reversed(x))</code>);</li>
            <li><code>in</code> / <code>not in</code> — проверка принадлежности элемента (подстроки в строке или элемента в списке);</li>
            <li><code>+</code> — конкатенация (склеивание строк или списков);</li>
            <li><code>*</code> — повторение строки или списка заданное число раз.</li>
          </ul>
        `,
        examples: [
          {
            title: 'Универсальные функции и операторы',
            code: `a = [5, 1, 9, 3]
word = "алгоритм"

print("Длина списка:", len(a), "Длина слова:", len(word))
print("sorted(a):", sorted(a))
print("sorted(word):", sorted(word))
print("reversed(a):", list(reversed(a)))

print("9 в списке?", 9 in a)
print("'ритм' в слове?", "ритм" in word)

print("Конкатенация:", [1, 2] + [3, 4])
print("Повторение:", "Py!" * 3)
print("Число в строку:", str(123) + "45")`
          }
        ]
      },
      {
        title: '4. Пользовательские функции (def)',
        theory: `
          <p>Функция определяется ключевым словом <code>def</code>. Она позволяет вынести повторяющийся блок кода и вызывать его многократно.</p>
          <div class="callout warn">
            <strong>Разница между <code>return</code> и <code>print()</code> (частая ошибка на ГЭЦ):</strong><br/>
            <code>print()</code> просто выводит значение на экран, после чего функция возвращает <code>None</code>. Оператор <code>return</code> завершает работу функции и передаёт результат обратно в место вызова для дальнейших вычислений.
          </div>
          <p><strong>Локальные и глобальные переменные:</strong> переменные, созданные внутри функции, являются <em>локальными</em> и не видны снаружи. Переменные, объявленные в основной программе, — <em>глобальные</em>.</p>
        `,
        examples: [
          {
            title: 'Параметры, аргументы, return и область видимости',
            code: `x = 100  # глобальная переменная

def square_sum(a, b):
    res = a ** 2 + b ** 2  # локальная переменная
    return res

ans = square_sum(3, 4)
print("Результат функции:", ans)
print("Глобальная x не изменилась:", x)`
          }
        ]
      }
    ]
  },

  {
    id: 'module-3',
    number: '03',
    title: 'Модуль 3: Все три вида алгоритмов',
    subtitle: 'Линейные, разветвляющиеся и циклические алгоритмы в Python',
    estimatedTime: '30 мин',
    sections: [
      {
        title: '1. Линейные алгоритмы',
        theory: `
          <p><strong>Линейный алгоритм</strong> — алгоритм, в котором все команды выполняются строго последовательно, одна за другой, без проверок условий и повторений.</p>
          <p>Типичные задачи ГЭЦ: вычисление периметра и площади фигур, перевод единиц измерения (секунды в часы/минуты, байты в килобайты), обмен значений двух переменных.</p>
        `,
        examples: [
          {
            title: 'Площадь и периметр прямоугольника + перевод секунд',
            code: `a = 8
b = 5
P = 2 * (a + b)
S = a * b
print("Периметр:", P, "Площадь:", S)

total_sec = 3725
hours = total_sec // 3600
minutes = (total_sec % 3600) // 60
seconds = total_sec % 60
print(hours, "ч.", minutes, "мин.", seconds, "сек.")`
          }
        ]
      },
      {
        title: '2. Разветвляющиеся алгоритмы (if, elif, else)',
        theory: `
          <p><strong>Разветвляющийся алгоритм</strong> выбирает один из нескольких путей выполнения в зависимости от истинности условия. В Python отступы (4 пробела) строго обязательны!</p>
          <div class="grid-2">
            <div class="flowchart-box">
              <div class="fc-node">Ввод числа x</div>
              <div class="fc-arrow">↓</div>
              <div class="fc-diamond">x &gt; 0 ?</div>
              <div class="fc-arrow">↙ (Да) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↘ (Нет)</div>
              <div class="fc-node">Положительное &nbsp;|&nbsp; elif x &lt; 0 / else</div>
            </div>
            <div>
              <p><strong>Формы ветвления:</strong></p>
              <ul>
                <li><strong>Неполная:</strong> только <code>if</code>;</li>
                <li><strong>Полная:</strong> <code>if ... else</code>;</li>
                <li><strong>Множественное (каскадное):</strong> <code>if ... elif ... else</code>.</li>
              </ul>
              <p>Как только одно из условий в цепочке <code>if-elif-else</code> оказывается истинным, остальные ветви пропускаются.</p>
            </div>
          </div>
        `,
        examples: [
          {
            title: 'Оценка по баллам и определение чётности',
            code: `score = int(input())

if score >= 90:
    print("Отлично (5)")
elif score >= 70:
    print("Хорошо (4)")
elif score >= 50:
    print("Удовлетворительно (3)")
else:
    print("Недостаточно баллов")`,
            stdin: '82'
          }
        ]
      },
      {
        title: '3. Циклические алгоритмы (for, while, break, continue)',
        theory: `
          <p><strong>Циклический алгоритм</strong> многократно повторяет одно и то же действие (тело цикла).</p>
          <ul>
            <li>Цикл <code>for</code> с <code>range(start, stop, step)</code> используется, когда число повторений известно заранее. Значение <code>stop</code> в диапазон не входит!</li>
            <li>Цикл <code>while</code> выполняется, пока условие истинно (<code>True</code>).</li>
            <li><code>break</code> — немедленный выход из цикла; <code>continue</code> — переход к следующей итерации.</li>
          </ul>
          <div class="callout tip">
            <strong>Классические шаблоны ГЭЦ:</strong><br/>
            • <strong>Сумматор:</strong> до цикла <code>s = 0</code>, в цикле <code>s = s + x</code>;<br/>
            • <strong>Произведение:</strong> до цикла <code>p = 1</code>, в цикле <code>p = p * x</code>;<br/>
            • <strong>Счётчик:</strong> до цикла <code>k = 0</code>, в цикле при условии <code>k = k + 1</code>.
          </div>
        `,
        examples: [
          {
            title: 'Сумма чётных, счётчик, break и continue',
            code: `s = 0
k = 0

for i in range(1, 11):
    if i == 7:
        continue  # пропускаем 7
    if i % 2 == 0:
        s += i
        k += 1

print("Сумма чётных:", s)
print("Количество чётных:", k)

# Пример цикла while с break
n = 1
while n <= 10:
    if n == 5:
        break
    print(n, end=" ")
    n += 1`
          }
        ]
      }
    ]
  },

  {
    id: 'module-4',
    number: '04',
    title: 'Модуль 4: Классические экзаменационные алгоритмы ГЭЦ',
    subtitle: '6 обязательных алгоритмов с пошаговыми таблицами трассировки переменных',
    estimatedTime: '45 мин',
    algorithms: [
      {
        id: 'alg-quadratic',
        title: '1. Дискриминант и корни квадратного уравнения',
        description: 'Решение уравнения вида ax² + bx + c = 0 (a ≠ 0). Вычисляется D = b² - 4ac, затем анализируются случаи D > 0, D == 0 и D < 0.',
        code: `import math

a = float(input())
b = float(input())
c = float(input())

D = b ** 2 - 4 * a * c
print("D =", D)

if D > 0:
    x1 = (-b + math.sqrt(D)) / (2 * a)
    x2 = (-b - math.sqrt(D)) / (2 * a)
    print("Два корня:", x1, "и", x2)
elif D == 0:
    x = -b / (2 * a)
    print("Один корень:", x)
else:
    print("Действительных корней нет")`,
        stdin: '1\n-5\n6',
        traceTitle: 'Трассировка для a = 1, b = -5, c = 6',
        traceHeaders: ['Шаг', 'Операция', 'D', 'x1', 'x2', 'Вывод'],
        traceRows: [
          ['1', 'D = (-5)**2 - 4*1*6', '1', '—', '—', 'D = 1.0'],
          ['2', 'Проверка D > 0 (1 > 0)', '1', '—', '—', 'Истина'],
          ['3', 'x1 = (5 + 1) / 2', '1', '3.0', '—', '—'],
          ['4', 'x2 = (5 - 1) / 2', '1', '3.0', '2.0', 'Два корня: 3.0 и 2.0']
        ]
      },
      {
        id: 'alg-factorial',
        title: '2. Вычисление факториала (for и while)',
        description: 'Факториал n! = 1 × 2 × 3 × ... × n. По определению 0! = 1. Начальное значение произведения всегда p = 1.',
        code: `n = int(input())

# Версия с циклом for
p1 = 1
for i in range(1, n + 1):
    p1 *= i
print("Факториал (for):", p1)

# Версия с циклом while
p2 = 1
k = 1
while k <= n:
    p2 *= k
    k += 1
print("Факториал (while):", p2)`,
        stdin: '5',
        traceTitle: 'Трассировка цикла for для n = 5',
        traceHeaders: ['Итерация', 'i', 'p1 (до)', 'p1 = p1 * i'],
        traceRows: [
          ['До цикла', '—', '—', '1'],
          ['1', '1', '1', '1'],
          ['2', '2', '1', '2'],
          ['3', '3', '2', '6'],
          ['4', '4', '6', '24'],
          ['5', '5', '24', '120']
        ]
      },
      {
        id: 'alg-digits',
        title: '3. Среднее арифметическое, геометрическое, сумма и произведение цифр числа',
        description: 'Выделение цифр натурального числа с помощью % 10 (последняя цифра) и // 10 (отбрасывание последней цифры).',
        code: `n = int(input())
s = 0
p = 1
k = 0
temp = n

while temp > 0:
    digit = temp % 10
    s += digit
    p *= digit
    k += 1
    temp //= 10

arif = s / k
geom = p ** (1 / k)
print("Сумма цифр:", s)
print("Произведение цифр:", p)
print("Среднее арифметическое:", round(arif, 2))
print("Среднее геометрическое:", round(geom, 2))`,
        stdin: '248',
        traceTitle: 'Трассировка для числа n = 248',
        traceHeaders: ['Шаг', 'temp', 'digit = temp % 10', 's', 'p', 'k', 'temp //= 10'],
        traceRows: [
          ['Старт', '248', '—', '0', '1', '0', '—'],
          ['1', '248', '8', '8', '8', '1', '24'],
          ['2', '24', '4', '12', '32', '2', '2'],
          ['3', '2', '2', '14', '64', '3', '0 (конец)']
        ]
      },
      {
        id: 'alg-fibonacci',
        title: '4. Последовательность Фибоначчи',
        description: 'Каждое следующее число равно сумме двух предыдущих: 1, 1, 2, 3, 5, 8, 13, ...',
        code: `n = int(input())
a = 1
b = 1

for i in range(n):
    print(a, end=" ")
    a, b = b, a + b`,
        stdin: '7',
        traceTitle: 'Трассировка для n = 7 (первые 7 чисел)',
        traceHeaders: ['i', 'Вывод (a)', 'b (до сдвига)', 'Новое a', 'Новое b'],
        traceRows: [
          ['0', '1', '1', '1', '2'],
          ['1', '1', '2', '2', '3'],
          ['2', '2', '3', '3', '5'],
          ['3', '3', '5', '5', '8'],
          ['4', '5', '8', '8', '13']
        ]
      },
      {
        id: 'alg-armstrong-prime',
        title: '5. Числа Армстронга и проверка простого числа',
        description: 'Число Армстронга равно сумме своих цифр в степени количества цифр (напр., 153 = 1³ + 5³ + 3³). Простое число (> 1) делится только на 1 и само себя.',
        code: `n = int(input())

# Проверка на простое число
is_prime = True
if n < 2:
    is_prime = False
else:
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            is_prime = False
            break

print(n, "-> Простое?", is_prime)

# Проверка на число Армстронга
s_arm = 0
length = len(str(n))
t = n
while t > 0:
    s_arm += (t % 10) ** length
    t //= 10

print(n, "-> Армстронг?", s_arm == n)`,
        stdin: '153',
        traceTitle: 'Трассировка Армстронга для n = 153 (length = 3)',
        traceHeaders: ['Шаг', 't', 't % 10', '(t % 10) ** 3', 's_arm'],
        traceRows: [
          ['1', '153', '3', '27', '27'],
          ['2', '15', '5', '125', '152'],
          ['3', '1', '1', '1', '153 (== n, True)']
        ]
      },
      {
        id: 'alg-gcd-lcm',
        title: '6. НОД и НОК (алгоритм Евклида)',
        description: 'Наибольший общий делитель (НОД) находится заменой большего числа на остаток от деления. НОК вычисляется по формуле (a * b) // НОД.',
        code: `a = int(input())
b = int(input())

x = a
y = b
while y != 0:
    x, y = y, x % y

nod = x
nok = (a * b) // nod
print("НОД:", nod)
print("НОК:", nok)`,
        stdin: '48\n18',
        traceTitle: 'Трассировка Евклида для a = 48, b = 18',
        traceHeaders: ['Шаг', 'x', 'y', 'x % y', 'Следующие (x, y)'],
        traceRows: [
          ['1', '48', '18', '12', '(18, 12)'],
          ['2', '18', '12', '6', '(12, 6)'],
          ['3', '12', '6', '0', '(6, 0) -> НОД = 6, НОК = 144']
        ]
      }
    ]
  }
];
