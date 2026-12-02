const COURSE = {
  "chapters": [
    {
      "title": "Знакомство и навигация",
      "subtitle": "Ориентируемся в файловой системе",
      "paragraphs": [
        "Терминал — программа для ввода текстовых команд. Обычно их разбирает командная оболочка, например Bash. Приглашение student@linux:~$ не нужно переписывать: вводите только команду после него.",
        "Команда состоит из имени, параметров и аргументов: ls -la documents. Параметры меняют поведение, аргументы указывают объект работы. Регистр важен: Documents и documents — разные имена.",
        "pwd показывает текущий путь, ls — содержимое каталога, cd меняет каталог. Одинарная точка обозначает текущий каталог, две точки — родительский. Символ ~ в начале пути обозначает домашний каталог.",
        "Абсолютный путь начинается с / и не зависит от текущего места. Относительный путь отсчитывается от текущего каталога. В настоящем терминале man имя_команды открывает руководство; клавиша q закрывает его. В тренажёре используйте help."
      ],
      "example": "pwd\nls -la\ncd documents\npwd\ncd ..",
      "note": "Не путайте текущую папку и домашнюю. Команда без вывода тоже может успешно выполнить действие."
    },
    {
      "title": "Папки и файлы",
      "subtitle": "Создаём свою рабочую среду",
      "paragraphs": [
        "mkdir создаёт каталог, touch — пустой файл, если такого ещё нет. Существующее содержимое touch не стирает. Новая папка не становится текущей автоматически: перейти в неё нужно отдельно.",
        "Параметр -p у mkdir позволяет создать недостающие родительские каталоги. За одну команду можно передать несколько имён: mkdir notes images backup.",
        "Пробел разделяет аргументы. Чтобы имя с пробелом осталось одним аргументом, заключите его в кавычки: mkdir \"My notes\". Точка в начале имени скрывает его из обычного списка; ls -a показывает и такие имена.",
        "Регистр, расширение и расположение — часть пути. Файлы plan.txt и Plan.txt могут сосуществовать. В учебной системе домашний каталог — /home/student."
      ],
      "example": "mkdir -p course/week1\ntouch course/week1/notes.txt\nmkdir \"My notes\"\nls -a",
      "note": "Перед созданием файла убедитесь, что его родительский каталог существует."
    },
    {
      "title": "Содержимое и запись",
      "subtitle": "Читаем, создаём и дополняем текст",
      "paragraphs": [
        "cat выводит содержимое файла. Несколько аргументов позволяют последовательно вывести несколько файлов. head и tail показывают начало и конец; -n задаёт количество строк.",
        "echo выводит переданный текст и по умолчанию добавляет перевод строки. Кавычки сохраняют пробелы и объединяют фразу в один аргумент.",
        "Оператор > направляет вывод в файл и заменяет его содержимое. Оператор >> дописывает в конец. Если файла ещё нет, он создаётся; каталог для него должен существовать.",
        "Сначала продумайте, нужно ли сохранить предыдущие записи. Перенаправление обрабатывает оболочка, а не сама команда echo. Тренажёр поддерживает только одно перенаправление вывода в конце строки."
      ],
      "example": "cat readme.txt\nhead -n 2 readme.txt\necho \"Первое занятие\" > lesson.txt\necho \"Практика\" >> lesson.txt\ncat lesson.txt",
      "note": "Символ > перезаписывает файл. Чтобы сохранить прежний текст, дописывайте через >>."
    },
    {
      "title": "Копирование и порядок",
      "subtitle": "Копируем, перемещаем и удаляем",
      "paragraphs": [
        "cp источник назначение создаёт копию, mv источник назначение перемещает или переименовывает. Если назначение — существующий каталог, объект попадёт внутрь него.",
        "Для копирования дерева каталогов используйте cp -r. Перед копированием полезно проверить, существует ли папка назначения и как будет называться результат.",
        "rm удаляет обычный файл, rmdir — пустой каталог. Для непустого дерева есть rm -r. Такие действия в обычном терминале не перемещают файлы в корзину.",
        "Выполняйте упражнения в своей учебной папке. В браузере используется виртуальная файловая система: она не имеет доступа к файлам компьютера. Для каждого задания выдаётся отдельное состояние."
      ],
      "example": "cp documents/notes.txt backup/\nmv backup/notes.txt backup/notes-copy.txt\nmkdir draft\nrmdir draft",
      "note": "Перед удалением проверьте путь. Копия и перемещённый файл — разные результаты: у копии источник остаётся."
    },
    {
      "title": "Текст и конвейеры",
      "subtitle": "Соединяем небольшие инструменты",
      "paragraphs": [
        "Конвейер | передаёт стандартный вывод одной команды на стандартный ввод следующей. Например, cat documents/names.txt | sort сортирует строки.",
        "wc -l считает символы перевода строки, -w — слова, -c — байты. Количество байтов не всегда равно количеству букв: в UTF-8 русская буква обычно занимает несколько байтов.",
        "sort сортирует строки, uniq убирает только соседние повторы. Чтобы получить список уникальных имён, сначала отсортируйте его. Тренажёр использует простую сортировку; порядок в настоящем Linux зависит от локали.",
        "Результат конвейера можно сохранить в файл. В тренажёре поддерживается передача текстового вывода; обработка ошибок, статусы конвейера и сигналы полноценной оболочки не моделируются."
      ],
      "example": "sort documents/names.txt\nsort documents/names.txt | uniq\ncat documents/todo.txt | wc -l\nsort documents/names.txt | uniq > unique.txt",
      "note": "uniq не ищет повторы по всему файлу: сравниваются только соседние строки."
    },
    {
      "title": "Поиск файлов и строк",
      "subtitle": "Находим нужное среди данных",
      "paragraphs": [
        "find обходит дерево каталогов. Укажите начальную папку и условия: -type f оставляет обычные файлы, -type d — каталоги, -name сопоставляет имя с шаблоном.",
        "Шаблон \"*.txt\" означает имена с окончанием .txt. Звёздочка соответствует любой последовательности символов, вопросительный знак — одному символу. Кавычки помогают передать шаблон программе find без раскрытия оболочкой.",
        "grep ищет подходящие строки в файле или входящем тексте. Параметр -i игнорирует регистр, -n добавляет номера строк, -v оставляет несовпавшие, -c считает подходящие строки.",
        "В реальном grep используются регулярные выражения. Тренажёр поддерживает учебное подмножество поиска на основе JavaScript RegExp; сложные выражения могут отличаться. В заданиях достаточно обычных слов."
      ],
      "example": "find documents -name \"*.txt\"\nfind projects -type f\ngrep -i linux documents/notes.txt\ngrep -n Linux documents/notes.txt",
      "note": "find ищет объекты по пути и имени; grep — строки внутри текста."
    },
    {
      "title": "Права доступа",
      "subtitle": "Понимаем чтение, запись и запуск",
      "paragraphs": [
        "Права делятся на три группы: владелец, группа и остальные. Внутри каждой группы r — чтение, w — запись, x — выполнение. У каталога x означает возможность проходить по пути внутри него.",
        "Числовая запись складывает значения: чтение — 4, запись — 2, выполнение — 1. Например, 6 = чтение и запись, 5 = чтение и выполнение. Три цифры идут в порядке владелец / группа / остальные.",
        "chmod изменяет права. Для обычного личного файла можно задать 600, для исполняемого файла с чтением для остальных — 755. Не делайте всё доступным всем по привычке.",
        "ls -l показывает символьные права, stat — сведения об объекте. Здесь stat имеет сокращённый учебный вывод. Тренажёр меняет и проверяет биты прав, но не моделирует реальных пользователей, группы и запрет доступа. sudo, владельцы и запуск скриптов не поддерживаются."
      ],
      "example": "ls -l run.sh\nchmod 755 run.sh\nstat run.sh",
      "note": "У каталога право чтения не заменяет право прохода. Значение 777 обычно избыточно."
    },
    {
      "title": "Рабочие сценарии",
      "subtitle": "Решаем задачи из нескольких шагов",
      "paragraphs": [
        "Теперь объедините знакомые действия: организуйте файлы, подготовьте заметки, соберите копии и проверьте результат. Команды в условиях не перечисляются — выберите подходящие инструменты сами.",
        "Начинайте с ориентации: где вы находитесь и что уже существует? После изменения просмотрите структуру или содержимое, чтобы убедиться в результате.",
        "Сложную задачу разделяйте на шаги. Вводите по одной команде: тренажёр не поддерживает && и последовательности через точку с запятой. Конвейеры остаются доступны.",
        "После этих упражнений переходите к итоговой работе в настоящем Linux. Используйте отдельную учебную папку: исходные документы компьютера для проекта не нужны."
      ],
      "example": "mkdir -p lab/reports\necho \"Linux practice\" > lab/reports/day1.txt\ncp lab/reports/day1.txt backup/\ncat backup/day1.txt",
      "note": "Проверяйте результат действий, а не только отсутствие сообщения об ошибке."
    }
  ],
  "tasks": [
    {
      "chapter": 0,
      "title": "Где я нахожусь?",
      "desc": "Узнайте абсолютный путь текущей папки.",
      "requirements": [
        "Выведите текущий путь на экран."
      ],
      "solution": [
        "pwd"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "/home/student\n"
        },
        {
          "kind": "used",
          "value": "pwd"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: pwd"
    },
    {
      "chapter": 0,
      "title": "Имя пользователя",
      "desc": "Определите имя пользователя учебной системы.",
      "requirements": [
        "Выведите имя текущего пользователя."
      ],
      "solution": [
        "whoami"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "student\n"
        },
        {
          "kind": "used",
          "value": "whoami"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: whoami"
    },
    {
      "chapter": 0,
      "title": "Осмотритесь",
      "desc": "Посмотрите, что находится в домашней папке.",
      "requirements": [
        "Получите список её содержимого."
      ],
      "solution": [
        "ls"
      ],
      "checks": [
        {
          "kind": "used",
          "value": "ls"
        },
        {
          "kind": "outputContains",
          "value": "documents"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: ls"
    },
    {
      "chapter": 0,
      "title": "Внутрь документов",
      "desc": "Перейдите в папку с документами.",
      "requirements": [
        "Текущая папка должна быть /home/student/documents."
      ],
      "solution": [
        "cd documents"
      ],
      "checks": [
        {
          "kind": "cwd",
          "path": "/home/student/documents"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cd documents"
    },
    {
      "chapter": 0,
      "title": "На уровень выше",
      "desc": "Вернитесь из документов в родительскую папку.",
      "requirements": [
        "Текущая папка — домашняя."
      ],
      "solution": [
        "cd .."
      ],
      "checks": [
        {
          "kind": "cwd",
          "path": "/home/student"
        }
      ],
      "setup": [
        "cd documents"
      ],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cd .."
    },
    {
      "chapter": 0,
      "title": "Полный адрес",
      "desc": "Перейдите к демонстрационному проекту.",
      "requirements": [
        "Текущая папка — /home/student/projects/demo."
      ],
      "solution": [
        "cd /home/student/projects/demo"
      ],
      "checks": [
        {
          "kind": "cwd",
          "path": "/home/student/projects/demo"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cd /home/student/projects/demo"
    },
    {
      "chapter": 0,
      "title": "Домой из проекта",
      "desc": "Вернитесь из вложенного проекта домой.",
      "requirements": [
        "Текущая папка — /home/student."
      ],
      "solution": [
        "cd ~"
      ],
      "checks": [
        {
          "kind": "cwd",
          "path": "/home/student"
        }
      ],
      "setup": [
        "cd projects/demo"
      ],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cd ~"
    },
    {
      "chapter": 0,
      "title": "Невидимые соседи",
      "desc": "Посмотрите все имена, включая скрытые.",
      "requirements": [
        "В списке должен появиться скрытый файл .secret."
      ],
      "solution": [
        "ls -a"
      ],
      "checks": [
        {
          "kind": "used",
          "value": "ls"
        },
        {
          "kind": "outputContains",
          "value": ".secret"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: ls -a"
    },
    {
      "chapter": 1,
      "title": "Первая папка",
      "desc": "Подготовьте место для занятий.",
      "requirements": [
        "Создайте каталог linux_practice в домашней папке."
      ],
      "solution": [
        "mkdir linux_practice"
      ],
      "checks": [
        {
          "kind": "dir",
          "path": "linux_practice"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mkdir linux_practice"
    },
    {
      "chapter": 1,
      "title": "Три направления",
      "desc": "Создайте папки для учебных материалов.",
      "requirements": [
        "Рядом должны появиться notes, scripts и reports."
      ],
      "solution": [
        "mkdir notes scripts reports"
      ],
      "checks": [
        {
          "kind": "dir",
          "path": "notes"
        },
        {
          "kind": "dir",
          "path": "scripts"
        },
        {
          "kind": "dir",
          "path": "reports"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mkdir notes scripts reports"
    },
    {
      "chapter": 1,
      "title": "Первый файл",
      "desc": "Создайте пустой текстовый файл.",
      "requirements": [
        "В домашней папке должен появиться student.txt без содержимого."
      ],
      "solution": [
        "touch student.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "student.txt",
          "content": ""
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: touch student.txt"
    },
    {
      "chapter": 1,
      "title": "План в документах",
      "desc": "Подготовьте файл для плана.",
      "requirements": [
        "Создайте пустой plan.txt в папке documents."
      ],
      "solution": [
        "touch documents/plan.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "documents/plan.txt",
          "content": ""
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: touch documents/plan.txt"
    },
    {
      "chapter": 1,
      "title": "Вложенная структура",
      "desc": "Подготовьте папку для первой недели курса.",
      "requirements": [
        "Создайте дерево course/week1/tasks."
      ],
      "solution": [
        "mkdir -p course/week1/tasks"
      ],
      "checks": [
        {
          "kind": "dir",
          "path": "course/week1/tasks"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mkdir -p course/week1/tasks"
    },
    {
      "chapter": 1,
      "title": "Имя с пробелом",
      "desc": "Создайте папку с составным именем.",
      "requirements": [
        "В домашней папке нужен один каталог My notes."
      ],
      "solution": [
        "mkdir \"My notes\""
      ],
      "checks": [
        {
          "kind": "dir",
          "path": "My notes"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mkdir \"My notes\""
    },
    {
      "chapter": 1,
      "title": "Скрытая заметка",
      "desc": "Создайте скрытый пустой файл.",
      "requirements": [
        "В домашней папке нужен файл .draft."
      ],
      "solution": [
        "touch .draft"
      ],
      "checks": [
        {
          "kind": "file",
          "path": ".draft",
          "content": ""
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: touch .draft"
    },
    {
      "chapter": 1,
      "title": "Мини-структура проекта",
      "desc": "Подготовьте каталог нового сайта.",
      "requirements": [
        "Нужны папки site/images и site/styles.",
        "В site создайте пустой index.html."
      ],
      "solution": [
        "mkdir -p site/images site/styles",
        "touch site/index.html"
      ],
      "checks": [
        {
          "kind": "dir",
          "path": "site/images"
        },
        {
          "kind": "dir",
          "path": "site/styles"
        },
        {
          "kind": "file",
          "path": "site/index.html",
          "content": ""
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mkdir -p site/images site/styles"
    },
    {
      "chapter": 2,
      "title": "Прочитайте приветствие",
      "desc": "Ознакомьтесь с содержимым стартового файла.",
      "requirements": [
        "Выведите весь readme.txt."
      ],
      "solution": [
        "cat readme.txt"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "Welcome to Linux\nPractice every day\nLearn by doing\n"
        },
        {
          "kind": "used",
          "value": "cat"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cat readme.txt"
    },
    {
      "chapter": 2,
      "title": "Только начало",
      "desc": "Посмотрите первые две строки приветствия.",
      "requirements": [
        "На экране нужны только две начальные строки readme.txt."
      ],
      "solution": [
        "head -n 2 readme.txt"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "Welcome to Linux\nPractice every day\n"
        },
        {
          "kind": "used",
          "value": "head"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: head -n 2 readme.txt"
    },
    {
      "chapter": 2,
      "title": "Только конец",
      "desc": "Посмотрите последнюю строку приветствия.",
      "requirements": [
        "Выведите только последнюю строку readme.txt."
      ],
      "solution": [
        "tail -n 1 readme.txt"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "Learn by doing\n"
        },
        {
          "kind": "used",
          "value": "tail"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: tail -n 1 readme.txt"
    },
    {
      "chapter": 2,
      "title": "Первая запись",
      "desc": "Запишите учебное приветствие.",
      "requirements": [
        "Файл hello.txt должен содержать строку Hello Linux и перевод строки."
      ],
      "solution": [
        "echo \"Hello Linux\" > hello.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "hello.txt",
          "content": "Hello Linux\n"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: echo \"Hello Linux\" > hello.txt"
    },
    {
      "chapter": 2,
      "title": "Допишите заметку",
      "desc": "Сохраните прежний текст и добавьте новый.",
      "requirements": [
        "В diary.txt сохраните строку Day 1.",
        "Добавьте второй строкой Practice."
      ],
      "solution": [
        "echo \"Practice\" >> diary.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "diary.txt",
          "content": "Day 1\nPractice\n"
        }
      ],
      "setup": [
        "echo \"Day 1\" > diary.txt"
      ],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: echo \"Practice\" >> diary.txt"
    },
    {
      "chapter": 2,
      "title": "Замените черновик",
      "desc": "Старый текст больше не нужен.",
      "requirements": [
        "Файл draft.txt должен содержать только Final version и перевод строки."
      ],
      "solution": [
        "echo \"Final version\" > draft.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "draft.txt",
          "content": "Final version\n"
        }
      ],
      "setup": [
        "echo \"Old draft\" > draft.txt"
      ],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: echo \"Final version\" > draft.txt"
    },
    {
      "chapter": 2,
      "title": "Две строки о себе",
      "desc": "Создайте краткую анкету.",
      "requirements": [
        "В profile.txt первая строка — Name: Student.",
        "Вторая строка — Group: IT-1."
      ],
      "solution": [
        "echo \"Name: Student\" > profile.txt",
        "echo \"Group: IT-1\" >> profile.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "profile.txt",
          "content": "Name: Student\nGroup: IT-1\n"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: echo \"Name: Student\" > profile.txt"
    },
    {
      "chapter": 2,
      "title": "Соберите два текста",
      "desc": "Соедините заметки с задачами в одном файле.",
      "requirements": [
        "Создайте combined.txt.",
        "Сначала весь documents/notes.txt, затем весь documents/todo.txt."
      ],
      "solution": [
        "cat documents/notes.txt documents/todo.txt > combined.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "combined.txt",
          "content": "Linux is flexible\nlinux is useful\nTerminal practice\nread\nwrite\npractice\n"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cat documents/notes.txt documents/todo.txt > combined.txt"
    },
    {
      "chapter": 3,
      "title": "Резервная копия",
      "desc": "Сохраните копию заметок.",
      "requirements": [
        "В backup нужен notes.txt с исходным текстом.",
        "Исходник documents/notes.txt должен остаться."
      ],
      "solution": [
        "cp documents/notes.txt backup/"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "backup/notes.txt",
          "content": "Linux is flexible\nlinux is useful\nTerminal practice\n"
        },
        {
          "kind": "file",
          "path": "documents/notes.txt"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cp documents/notes.txt backup/"
    },
    {
      "chapter": 3,
      "title": "Новое имя",
      "desc": "Переименуйте временный файл.",
      "requirements": [
        "Вместо old.txt должен появиться new.txt с прежним текстом."
      ],
      "solution": [
        "mv old.txt new.txt"
      ],
      "checks": [
        {
          "kind": "absent",
          "path": "old.txt"
        },
        {
          "kind": "file",
          "path": "new.txt",
          "content": "Keep me\n"
        }
      ],
      "setup": [
        "echo \"Keep me\" > old.txt"
      ],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mv old.txt new.txt"
    },
    {
      "chapter": 3,
      "title": "Переместите документ",
      "desc": "Уберите план в папку документов.",
      "requirements": [
        "Файл plan.txt должен оказаться в documents.",
        "В домашней папке его быть не должно."
      ],
      "solution": [
        "mv plan.txt documents/"
      ],
      "checks": [
        {
          "kind": "absent",
          "path": "plan.txt"
        },
        {
          "kind": "file",
          "path": "documents/plan.txt",
          "content": "Plan\n"
        }
      ],
      "setup": [
        "echo Plan > plan.txt"
      ],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mv plan.txt documents/"
    },
    {
      "chapter": 3,
      "title": "Копия проекта",
      "desc": "Сохраните демонстрационный сайт целиком.",
      "requirements": [
        "Создайте backup/demo с двумя исходными файлами.",
        "Каталог projects/demo должен остаться."
      ],
      "solution": [
        "cp -r projects/demo backup/"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "backup/demo/index.html",
          "content": "<h1>Hello</h1>\n"
        },
        {
          "kind": "file",
          "path": "backup/demo/style.css",
          "content": "body { color: green; }\n"
        },
        {
          "kind": "dir",
          "path": "projects/demo"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cp -r projects/demo backup/"
    },
    {
      "chapter": 3,
      "title": "Удалите черновик",
      "desc": "Уберите ненужный временный файл.",
      "requirements": [
        "Удалите temp.txt, сохранив readme.txt."
      ],
      "solution": [
        "rm temp.txt"
      ],
      "checks": [
        {
          "kind": "absent",
          "path": "temp.txt"
        },
        {
          "kind": "file",
          "path": "readme.txt"
        }
      ],
      "setup": [
        "touch temp.txt"
      ],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: rm temp.txt"
    },
    {
      "chapter": 3,
      "title": "Пустая папка",
      "desc": "Удалите ненужный пустой каталог.",
      "requirements": [
        "Каталога scratch больше нет; документы сохранены."
      ],
      "solution": [
        "rmdir scratch"
      ],
      "checks": [
        {
          "kind": "absent",
          "path": "scratch"
        },
        {
          "kind": "dir",
          "path": "documents"
        }
      ],
      "setup": [
        "mkdir scratch"
      ],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: rmdir scratch"
    },
    {
      "chapter": 3,
      "title": "Временное дерево",
      "desc": "Уберите созданное для упражнения дерево.",
      "requirements": [
        "Удалите каталог temp со всем содержимым.",
        "Не затрагивайте projects."
      ],
      "solution": [
        "rm -r temp"
      ],
      "checks": [
        {
          "kind": "absent",
          "path": "temp"
        },
        {
          "kind": "dir",
          "path": "projects"
        }
      ],
      "setup": [
        "mkdir -p temp/cache",
        "touch temp/cache/data.txt"
      ],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: rm -r temp"
    },
    {
      "chapter": 3,
      "title": "Копия под другим именем",
      "desc": "Сохраните памятку отдельно.",
      "requirements": [
        "Создайте backup/welcome.txt с текстом readme.txt.",
        "Сохраните исходный readme.txt."
      ],
      "solution": [
        "cp readme.txt backup/welcome.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "backup/welcome.txt",
          "content": "Welcome to Linux\nPractice every day\nLearn by doing\n"
        },
        {
          "kind": "file",
          "path": "readme.txt"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cp readme.txt backup/welcome.txt"
    },
    {
      "chapter": 4,
      "title": "Сколько строк?",
      "desc": "Посчитайте количество строк в списке задач.",
      "requirements": [
        "На экране должно быть число строк documents/todo.txt."
      ],
      "solution": [
        "wc -l documents/todo.txt"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "3\n"
        },
        {
          "kind": "used",
          "value": "wc"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: wc -l documents/todo.txt"
    },
    {
      "chapter": 4,
      "title": "Сколько слов?",
      "desc": "Посчитайте слова в приветствии.",
      "requirements": [
        "На экране нужно число слов readme.txt."
      ],
      "solution": [
        "wc -w readme.txt"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "9\n"
        },
        {
          "kind": "used",
          "value": "wc"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: wc -w readme.txt"
    },
    {
      "chapter": 4,
      "title": "По алфавиту",
      "desc": "Упорядочите список имён.",
      "requirements": [
        "Выведите все имена из documents/names.txt по алфавиту, сохранив повторы."
      ],
      "solution": [
        "sort documents/names.txt"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "anna\nanna\nbob\noleg\n"
        },
        {
          "kind": "used",
          "value": "sort"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: sort documents/names.txt"
    },
    {
      "chapter": 4,
      "title": "Без повторов",
      "desc": "Получите уникальный отсортированный список имён.",
      "requirements": [
        "Каждое имя на экране должно встретиться ровно один раз."
      ],
      "solution": [
        "sort documents/names.txt | uniq"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "anna\nbob\noleg\n"
        },
        {
          "kind": "used",
          "value": "uniq"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: sort documents/names.txt | uniq"
    },
    {
      "chapter": 4,
      "title": "Сохраните список",
      "desc": "Подготовьте отдельный файл с уникальными именами.",
      "requirements": [
        "В unique.txt нужны anna, bob, oleg — по одному имени на строку."
      ],
      "solution": [
        "sort documents/names.txt | uniq > unique.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "unique.txt",
          "content": "anna\nbob\noleg\n"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: sort documents/names.txt | uniq > unique.txt"
    },
    {
      "chapter": 4,
      "title": "Только первое имя",
      "desc": "Найдите первое имя в отсортированном списке.",
      "requirements": [
        "Выведите одну строку: первое имя по алфавиту."
      ],
      "solution": [
        "sort documents/names.txt | head -n 1"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "anna\n"
        },
        {
          "kind": "used",
          "value": "head"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: sort documents/names.txt | head -n 1"
    },
    {
      "chapter": 4,
      "title": "Сосчитайте уникальные имена",
      "desc": "Объедините обработку списка и подсчёт.",
      "requirements": [
        "Выведите число различных имён в documents/names.txt."
      ],
      "solution": [
        "sort documents/names.txt | uniq | wc -l"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "3\n"
        },
        {
          "kind": "used",
          "value": "uniq"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: sort documents/names.txt | uniq | wc -l"
    },
    {
      "chapter": 4,
      "title": "Последние две задачи",
      "desc": "Сохраните конец списка отдельно.",
      "requirements": [
        "В last-tasks.txt нужны две последние строки documents/todo.txt."
      ],
      "solution": [
        "tail -n 2 documents/todo.txt > last-tasks.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "last-tasks.txt",
          "content": "write\npractice\n"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: tail -n 2 documents/todo.txt > last-tasks.txt"
    },
    {
      "chapter": 5,
      "title": "Где лежит страница?",
      "desc": "Найдите файл главной страницы проекта.",
      "requirements": [
        "Поищите в projects файл с именем index.html."
      ],
      "solution": [
        "find projects -name \"index.html\""
      ],
      "checks": [
        {
          "kind": "output",
          "value": "projects/demo/index.html\n"
        },
        {
          "kind": "used",
          "value": "find"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: find projects -name \"index.html\""
    },
    {
      "chapter": 5,
      "title": "Текстовые документы",
      "desc": "Найдите все текстовые файлы в папке документов.",
      "requirements": [
        "Выведите пути ко всем пяти файлам с окончанием .txt внутри documents."
      ],
      "solution": [
        "find documents -name \"*.txt\" -type f"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "documents/empty.txt\ndocuments/names.txt\ndocuments/notes.txt\ndocuments/numbers.txt\ndocuments/todo.txt\n"
        },
        {
          "kind": "used",
          "value": "find"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: find documents -name \"*.txt\" -type f"
    },
    {
      "chapter": 5,
      "title": "Только каталоги",
      "desc": "Исследуйте структуру проектов.",
      "requirements": [
        "Выведите projects и все каталоги внутри него, без файлов."
      ],
      "solution": [
        "find projects -type d"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "projects\nprojects/demo\n"
        },
        {
          "kind": "used",
          "value": "find"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: find projects -type d"
    },
    {
      "chapter": 5,
      "title": "Точное слово",
      "desc": "Найдите строку с Linux с заглавной буквы.",
      "requirements": [
        "В documents/notes.txt выведите подходящую строку с учётом регистра."
      ],
      "solution": [
        "grep Linux documents/notes.txt"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "Linux is flexible\n"
        },
        {
          "kind": "used",
          "value": "grep"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: grep Linux documents/notes.txt"
    },
    {
      "chapter": 5,
      "title": "Регистр не важен",
      "desc": "Найдите все упоминания Linux.",
      "requirements": [
        "Выведите строки documents/notes.txt со словом linux в любом регистре."
      ],
      "solution": [
        "grep -i linux documents/notes.txt"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "Linux is flexible\nlinux is useful\n"
        },
        {
          "kind": "used",
          "value": "grep"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: grep -i linux documents/notes.txt"
    },
    {
      "chapter": 5,
      "title": "Где именно?",
      "desc": "Покажите номер найденной строки.",
      "requirements": [
        "Найдите Terminal в documents/notes.txt.",
        "В выводе должен быть номер строки перед текстом."
      ],
      "solution": [
        "grep -n Terminal documents/notes.txt"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "3:Terminal practice\n"
        },
        {
          "kind": "used",
          "value": "grep"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: grep -n Terminal documents/notes.txt"
    },
    {
      "chapter": 5,
      "title": "Исключите совпадения",
      "desc": "Оставьте строки без упоминаний Linux.",
      "requirements": [
        "Из documents/notes.txt выведите только строки без linux в любом регистре."
      ],
      "solution": [
        "grep -iv linux documents/notes.txt"
      ],
      "checks": [
        {
          "kind": "output",
          "value": "Terminal practice\n"
        },
        {
          "kind": "used",
          "value": "grep"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: grep -iv linux documents/notes.txt"
    },
    {
      "chapter": 5,
      "title": "Результат в файл",
      "desc": "Соберите найденные строки в отдельный документ.",
      "requirements": [
        "В matches.txt нужны все строки documents/notes.txt с linux независимо от регистра."
      ],
      "solution": [
        "grep -i linux documents/notes.txt > matches.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "matches.txt",
          "content": "Linux is flexible\nlinux is useful\n"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: grep -i linux documents/notes.txt > matches.txt"
    },
    {
      "chapter": 6,
      "title": "Осмотрите права",
      "desc": "Узнайте права у run.sh.",
      "requirements": [
        "Выведите сведения о файле с символьными правами."
      ],
      "solution": [
        "ls -l run.sh"
      ],
      "checks": [
        {
          "kind": "used",
          "value": "ls"
        },
        {
          "kind": "outputContains",
          "value": "-rw-r--r--"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: ls -l run.sh"
    },
    {
      "chapter": 6,
      "title": "Личный документ",
      "desc": "Ограничьте доступ к заметкам.",
      "requirements": [
        "Владелец читает и изменяет documents/notes.txt.",
        "Группа и остальные не имеют прав."
      ],
      "solution": [
        "chmod 600 documents/notes.txt"
      ],
      "checks": [
        {
          "kind": "mode",
          "path": "documents/notes.txt",
          "value": "600"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: chmod 600 documents/notes.txt"
    },
    {
      "chapter": 6,
      "title": "Чтение для остальных",
      "desc": "Настройте доступ к приветствию.",
      "requirements": [
        "Владелец читает и изменяет readme.txt.",
        "Группа и остальные могут только читать."
      ],
      "solution": [
        "chmod 644 readme.txt"
      ],
      "checks": [
        {
          "kind": "mode",
          "path": "readme.txt",
          "value": "644"
        },
        {
          "kind": "used",
          "value": "chmod"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: chmod 644 readme.txt"
    },
    {
      "chapter": 6,
      "title": "Личный запуск",
      "desc": "Сделайте файл исполняемым только для владельца.",
      "requirements": [
        "Владелец читает, пишет и выполняет run.sh.",
        "У остальных групп прав нет."
      ],
      "solution": [
        "chmod 700 run.sh"
      ],
      "checks": [
        {
          "kind": "mode",
          "path": "run.sh",
          "value": "700"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: chmod 700 run.sh"
    },
    {
      "chapter": 6,
      "title": "Запуск для всех",
      "desc": "Подготовьте файл к выполнению с сохранением контроля записи.",
      "requirements": [
        "run.sh читают и выполняют все.",
        "Изменять его может только владелец."
      ],
      "solution": [
        "chmod 755 run.sh"
      ],
      "checks": [
        {
          "kind": "mode",
          "path": "run.sh",
          "value": "755"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: chmod 755 run.sh"
    },
    {
      "chapter": 6,
      "title": "Закрытая папка",
      "desc": "Создайте личный каталог.",
      "requirements": [
        "Нужен каталог private в домашней папке.",
        "Только владелец имеет все три права."
      ],
      "solution": [
        "mkdir private",
        "chmod 700 private"
      ],
      "checks": [
        {
          "kind": "dir",
          "path": "private"
        },
        {
          "kind": "mode",
          "path": "private",
          "value": "700"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mkdir private"
    },
    {
      "chapter": 6,
      "title": "Только чтение",
      "desc": "Настройте документ без записи и запуска.",
      "requirements": [
        "Все группы могут читать readme.txt.",
        "Никому не назначены запись и выполнение."
      ],
      "solution": [
        "chmod 444 readme.txt"
      ],
      "checks": [
        {
          "kind": "mode",
          "path": "readme.txt",
          "value": "444"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: chmod 444 readme.txt"
    },
    {
      "chapter": 6,
      "title": "Измените и проверьте",
      "desc": "Поменяйте права и получите подтверждение.",
      "requirements": [
        "У run.sh должны быть права 750.",
        "Выведите сведения, где видно числовое значение."
      ],
      "solution": [
        "chmod 750 run.sh",
        "stat run.sh"
      ],
      "checks": [
        {
          "kind": "mode",
          "path": "run.sh",
          "value": "750"
        },
        {
          "kind": "used",
          "value": "stat"
        },
        {
          "kind": "outputContains",
          "value": "750"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: chmod 750 run.sh"
    },
    {
      "chapter": 7,
      "title": "Рабочее место",
      "desc": "Подготовьте структуру курса.",
      "requirements": [
        "Создайте workspace/docs, workspace/scripts, workspace/backup.",
        "Перейдите в workspace."
      ],
      "solution": [
        "mkdir -p workspace/docs workspace/scripts workspace/backup",
        "cd workspace"
      ],
      "checks": [
        {
          "kind": "dir",
          "path": "/home/student/workspace/docs"
        },
        {
          "kind": "dir",
          "path": "/home/student/workspace/scripts"
        },
        {
          "kind": "dir",
          "path": "/home/student/workspace/backup"
        },
        {
          "kind": "cwd",
          "path": "/home/student/workspace"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mkdir -p workspace/docs workspace/scripts workspace/backup"
    },
    {
      "chapter": 7,
      "title": "Журнал занятия",
      "desc": "Подготовьте короткую запись о работе.",
      "requirements": [
        "Создайте lab/journal.txt с двумя строками: Start и Complete."
      ],
      "solution": [
        "mkdir lab",
        "echo Start > lab/journal.txt",
        "echo Complete >> lab/journal.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "lab/journal.txt",
          "content": "Start\nComplete\n"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mkdir lab"
    },
    {
      "chapter": 7,
      "title": "Снимок перед изменением",
      "desc": "Сохраните исходник, а затем замените его.",
      "requirements": [
        "Скопируйте documents/todo.txt в backup.",
        "В исходном файле оставьте только строку Done."
      ],
      "solution": [
        "cp documents/todo.txt backup/",
        "echo Done > documents/todo.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "backup/todo.txt",
          "content": "read\nwrite\npractice\n"
        },
        {
          "kind": "file",
          "path": "documents/todo.txt",
          "content": "Done\n"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cp documents/todo.txt backup/"
    },
    {
      "chapter": 7,
      "title": "Чистый список участников",
      "desc": "Подготовьте данные для отчёта.",
      "requirements": [
        "В reports/people.txt нужен отсортированный уникальный список имён из documents/names.txt."
      ],
      "solution": [
        "mkdir reports",
        "sort documents/names.txt | uniq > reports/people.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "reports/people.txt",
          "content": "anna\nbob\noleg\n"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mkdir reports"
    },
    {
      "chapter": 7,
      "title": "Отчёт по поиску",
      "desc": "Сохраните число подходящих строк.",
      "requirements": [
        "В reports/count.txt нужно количество строк со словом linux независимо от регистра в documents/notes.txt."
      ],
      "solution": [
        "mkdir reports",
        "grep -ic linux documents/notes.txt > reports/count.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "reports/count.txt",
          "content": "2\n"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mkdir reports"
    },
    {
      "chapter": 7,
      "title": "Подготовьте выдачу",
      "desc": "Соберите отдельную копию сайта.",
      "requirements": [
        "Создайте release как копию projects/demo.",
        "Переименуйте копию style.css в theme.css.",
        "Оригинал проекта не меняйте."
      ],
      "solution": [
        "cp -r projects/demo release",
        "mv release/style.css release/theme.css"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "release/index.html",
          "content": "<h1>Hello</h1>\n"
        },
        {
          "kind": "file",
          "path": "release/theme.css",
          "content": "body { color: green; }\n"
        },
        {
          "kind": "absent",
          "path": "release/style.css"
        },
        {
          "kind": "file",
          "path": "projects/demo/style.css"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cp -r projects/demo release"
    },
    {
      "chapter": 7,
      "title": "Уборка после работы",
      "desc": "Сохраните важное и удалите временное.",
      "requirements": [
        "Скопируйте temp/result.txt в backup.",
        "Затем удалите только дерево temp."
      ],
      "solution": [
        "cp temp/result.txt backup/",
        "rm -r temp"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "backup/result.txt",
          "content": "Ready\n"
        },
        {
          "kind": "absent",
          "path": "temp"
        }
      ],
      "setup": [
        "mkdir -p temp/cache",
        "echo Ready > temp/result.txt",
        "touch temp/cache/data.txt"
      ],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: cp temp/result.txt backup/"
    },
    {
      "chapter": 7,
      "title": "Финальная мини-папка",
      "desc": "Соберите небольшой комплект с ограниченным доступом.",
      "requirements": [
        "Создайте handoff/info.txt со строкой Linux ready.",
        "Сохраните копию в backup/info.txt.",
        "Для handoff/info.txt разрешите чтение и запись только владельцу."
      ],
      "solution": [
        "mkdir handoff",
        "echo \"Linux ready\" > handoff/info.txt",
        "cp handoff/info.txt backup/",
        "chmod 600 handoff/info.txt"
      ],
      "checks": [
        {
          "kind": "file",
          "path": "handoff/info.txt",
          "content": "Linux ready\n"
        },
        {
          "kind": "file",
          "path": "backup/info.txt",
          "content": "Linux ready\n"
        },
        {
          "kind": "mode",
          "path": "handoff/info.txt",
          "value": "600"
        }
      ],
      "setup": [],
      "hint": "Подумайте, какой инструмент решает эту задачу. Вариант: mkdir handoff"
    }
  ],
  "project": [
    {
      "title": "Осмотритесь и составьте план",
      "requirements": [
        "Распакуйте набор в отдельную папку Linux_Team_Project. Откройте именно её в терминале. Подойдут Linux на компьютере, учебная виртуальная машина или установленный WSL с Linux.",
        "Определите текущий путь и пользователя. Получите обычный и подробный списки содержимого, включая скрытые файлы.",
        "Изучите исходные тексты в input. Пока ничего не удаляйте. Сохраните в отдельной заметке путь рабочей папки и перечень исходников."
      ]
    },
    {
      "title": "Создайте рабочую структуру",
      "requirements": [
        "Внутри папки проекта создайте docs, reports, backup и temp.",
        "В docs создайте папки team и logs. Подготовьте пустой файл docs/logs/session.txt.",
        "Перейдите в docs/team и вернитесь в корень проекта. Убедитесь, что исходная папка input находится на месте."
      ]
    },
    {
      "title": "Подготовьте документацию",
      "requirements": [
        "Создайте docs/team/about.txt: первая строка — имя вашей команды, вторая — номер группы, третья — тема работы.",
        "В session.txt запишите три этапа: Start, Practice, Complete — по одному на строке. Дополняйте запись, сохраняя предыдущие строки.",
        "Просмотрите оба файла. Сохраните первую строку about.txt в reports/team-name.txt."
      ]
    },
    {
      "title": "Обработайте данные",
      "requirements": [
        "Из input/people.txt получите отсортированный список уникальных имён и сохраните его в reports/people.txt.",
        "Сохраните количество уникальных имён в reports/people-count.txt. Для выданного набора ожидается 4.",
        "Из input/notes.txt выберите строки с linux независимо от регистра и сохраните в reports/linux-lines.txt. Ожидаются две строки.",
        "Создайте reports/text-files.txt со списком текстовых файлов внутри input."
      ]
    },
    {
      "title": "Сохраните копии",
      "requirements": [
        "Скопируйте всю папку docs в backup, сохранив исходник.",
        "Отдельно скопируйте reports/people.txt в backup под именем people-final.txt.",
        "Переименуйте только исходный docs/team/about.txt в team-info.txt. Убедитесь, что в копии backup/docs/team сохранилось прежнее имя about.txt."
      ]
    },
    {
      "title": "Настройте права",
      "requirements": [
        "Для docs/team/team-info.txt оставьте чтение и запись только владельцу.",
        "Для reports/people.txt разрешите владельцу чтение и запись, группе и остальным — только чтение.",
        "Для каталога docs/logs назначьте все три права только владельцу.",
        "Проверьте числовые и символьные права; запишите результат в отчёт. Не меняйте права файлов вне проекта."
      ]
    },
    {
      "title": "Наведите порядок",
      "requirements": [
        "В temp создайте тестовый файл, а затем удалите только папку temp с её содержимым.",
        "Создайте и удалите один пустой пробный каталог.",
        "Убедитесь, что input, docs, reports и backup со всеми нужными файлами остались на месте."
      ]
    },
    {
      "title": "Проверьте и сдайте",
      "requirements": [
        "Проверьте структуру, содержимое отчётов, наличие копий и назначенные права.",
        "Подготовьте report.txt с именем автора, группой, выполненными этапами и фактически использованными командами. Не добавляйте личные пути вне учебной папки.",
        "Приложите снимки структуры каталогов и проверки прав. Объясните разницу между копированием и перемещением, а также между заменой текста и дописыванием.",
        "Создайте архив папки через файловый менеджер. Права оцените по снимкам или при демонстрации в Linux: ZIP и распаковка на другой системе могут их не сохранить."
      ]
    }
  ]
};
if (typeof module !== "undefined") module.exports = COURSE;
