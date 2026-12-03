// ============================================================================
// Интерактивная шпаргалка перед экзаменом ГЭЦ (DİM)
// ============================================================================

window.CHEATSHEET_ITEMS = [
  // Методы строк
  { category: 'Строки', syntax: 's.upper()', desc: 'Все буквы строки в верхний регистр', example: '"baku".upper() -> "BAKU"' },
  { category: 'Строки', syntax: 's.lower()', desc: 'Все буквы строки в нижний регистр', example: '"BAKU".lower() -> "baku"' },
  { category: 'Строки', syntax: 's.capitalize()', desc: 'Первая буква заглавная, остальные строчные', example: '"пРиВет".capitalize() -> "Привет"' },
  { category: 'Строки', syntax: 's.title()', desc: 'Первая буква каждого слова заглавная', example: '"город баку".title() -> "Город Баку"' },
  { category: 'Строки', syntax: 's.count(sub)', desc: 'Количество непересекающихся вхождений подстроки', example: '"банан".count("а") -> 2' },
  { category: 'Строки', syntax: 's.find(sub)', desc: 'Индекс первого вхождения подстроки или -1', example: '"python".find("th") -> 2' },
  { category: 'Строки', syntax: 's.replace(old, new)', desc: 'Замена всех вхождений old на new', example: '"a-b".replace("-", "+") -> "a+b"' },
  { category: 'Строки', syntax: 's.split(sep)', desc: 'Разбиение строки в список по разделителю', example: '"1,2,3".split(",") -> ["1","2","3"]' },
  { category: 'Строки', syntax: 'sep.join(lst)', desc: 'Соединение списка строк в одну строку', example: '"-".join(["A","B"]) -> "A-B"' },
  { category: 'Строки', syntax: 's.strip()', desc: 'Удаление пробелов (и \\n) по краям строки', example: '"  ok  ".strip() -> "ok"' },
  { category: 'Строки', syntax: 's.isdigit()', desc: 'True, если строка непустая и состоит только из цифр', example: '"2026".isdigit() -> True' },
  { category: 'Строки', syntax: 's.isalpha()', desc: 'True, если строка непустая и состоит только из букв', example: '"Baku".isalpha() -> True' },
  { category: 'Строки', syntax: 's[start:stop:step]', desc: 'Срез строки (stop не включается)', example: '"Python"[::-1] -> "nohtyP"' },

  // Методы списков
  { category: 'Списки', syntax: 'lst.append(x)', desc: 'Добавляет элемент x в конец списка', example: 'a = [1]; a.append(2) -> [1, 2]' },
  { category: 'Списки', syntax: 'lst.insert(i, x)', desc: 'Вставляет элемент x на позицию i', example: '[1, 3].insert(1, 2) -> [1, 2, 3]' },
  { category: 'Списки', syntax: 'lst.pop(i)', desc: 'Удаляет и возвращает элемент по индексу (по умолч. последний)', example: '[10, 20].pop() -> 20' },
  { category: 'Списки', syntax: 'lst.remove(x)', desc: 'Удаляет первое вхождение значения x', example: '[1, 2, 1].remove(1) -> [2, 1]' },
  { category: 'Списки', syntax: 'lst.sort()', desc: 'Сортирует список на месте (по возрастанию)', example: 'a.sort(reverse=True)' },
  { category: 'Списки', syntax: 'lst.reverse()', desc: 'Разворачивает порядок элементов списка на месте', example: '[1, 2, 3].reverse() -> [3, 2, 1]' },
  { category: 'Списки', syntax: 'lst.count(x)', desc: 'Считает, сколько раз x встречается в списке', example: '[5, 1, 5].count(5) -> 2' },
  { category: 'Списки', syntax: 'lst.index(x)', desc: 'Индекс первого элемента со значением x', example: '[10, 20, 30].index(20) -> 1' },

  // Встроенные функции
  { category: 'Функции', syntax: 'len(x)', desc: 'Длина строки или количество элементов списка', example: 'len("Баку") -> 4' },
  { category: 'Функции', syntax: 'type(x)', desc: 'Определяет тип данных объекта', example: 'type(3.0) -> <class \'float\'>' },
  { category: 'Функции', syntax: 'int(x) / float(x) / str(x)', desc: 'Преобразование типов (целое, дробное, строка)', example: 'int("15") + 5 -> 20' },
  { category: 'Функции', syntax: 'abs(x)', desc: 'Модуль числа', example: 'abs(-12) -> 12' },
  { category: 'Функции', syntax: 'round(x, n)', desc: 'Округление числа x до n знаков после запятой', example: 'round(3.1415, 2) -> 3.14' },
  { category: 'Функции', syntax: 'pow(a, b)', desc: 'Возведение a в степень b (аналог a ** b)', example: 'pow(2, 5) -> 32' },
  { category: 'Функции', syntax: 'max(...) / min(...) / sum(lst)', desc: 'Максимум, минимум и сумма элементов', example: 'sum([1, 2, 3]) -> 6' },
  { category: 'Функции', syntax: 'sorted(x)', desc: 'Возвращает НОВЫЙ отсортированный список', example: 'sorted("cba") -> ["a","b","c"]' },
  { category: 'Функции', syntax: 'reversed(x)', desc: 'Обратный итератор (для вывода оберните в list())', example: 'list(reversed([1, 2])) -> [2, 1]' },
  { category: 'Функции', syntax: 'range(start, stop, step)', desc: 'Последовательность целых чисел (stop не входит)', example: 'list(range(1, 6, 2)) -> [1, 3, 5]' },
  { category: 'Функции', syntax: 'math.sqrt(x)', desc: 'Квадратный корень (требует import math)', example: 'math.sqrt(81) -> 9.0' },

  // Операторы и Escape-последовательности
  { category: 'Операторы и Escape', syntax: '//  %  **', desc: 'Целая часть, остаток от деления, степень', example: '17 // 5 = 3, 17 % 5 = 2, 2**3 = 8' },
  { category: 'Операторы и Escape', syntax: 'in / not in', desc: 'Проверка вхождения элемента или подстроки', example: '"а" in "Баку" -> True' },
  { category: 'Операторы и Escape', syntax: '\\n', desc: 'Перенос строки (новая строка)', example: 'print("А\\nБ") -> А и Б на разных строках' },
  { category: 'Операторы и Escape', syntax: '\\t', desc: 'Горизонтальная табуляция (отступ)', example: 'print("Имя:\\tАли")' },
  { category: 'Операторы и Escape', syntax: '\\\\  \\\'  \\"', desc: 'Экранирование слеша и кавычек внутри строки', example: 'print("Путь: C:\\\\Python")' }
];
