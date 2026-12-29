// Written by python/run_all.py: real outputs, do not edit.
export const PY = {
 "python": "Python 3.15.3",
 "files": {
  "01_capital.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"first_program.py\", line 1, in <module>\n    Print(\"Welcome to the café!\")\n    ^^^^^\nNameError: name 'Print' is not defined. Did you mean: 'print'?"
  },
  "01_challenge.py": {
   "exit": 0,
   "out": "====================\n    PYTHON CAFÉ\n===================="
  },
  "01_change.py": {
   "exit": 0,
   "out": "Welcome, Sara!\nOpen from 8 to 18"
  },
  "01_error.py": {
   "exit": 1,
   "out": "  File \"first_program.py\", line 2\n    print(\"Welcome to the café!)\n          ^\nSyntaxError: unterminated string literal (detected at line 2)"
  },
  "01_first_program.py": {
   "exit": 0,
   "out": "Welcome to the café!\nOpen from 8 to 18"
  },
  "01_repeat.py": {
   "exit": 0,
   "out": "Welcome, Sara!\n===================="
  },
  "01_swap.py": {
   "exit": 0,
   "out": "Open from 8 to 18\nWelcome to the café!"
  },
  "02_challenge.py": {
   "exit": 0,
   "out": "Latte + cake = 7.50"
  },
  "02_change.py": {
   "exit": 0,
   "out": "3 x Latte = 10.50"
  },
  "02_decimals.py": {
   "exit": 0,
   "out": "Total: 7.0\nTotal: 7.00"
  },
  "02_digit_error.py": {
   "exit": 1,
   "out": "  File \"order.py\", line 1\n    2price = 3.5\n    ^\nSyntaxError: invalid decimal literal"
  },
  "02_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"order.py\", line 2, in <module>\n    print(pric)\n          ^^^^\nNameError: name 'pric' is not defined. Did you mean: 'price'?"
  },
  "02_fixed.py": {
   "exit": 0,
   "out": "3.5"
  },
  "02_late.py": {
   "exit": 0,
   "out": "7.0"
  },
  "02_nof.py": {
   "exit": 0,
   "out": "{quantity} x {drink}"
  },
  "02_quotes.py": {
   "exit": 0,
   "out": "3.5\nprice"
  },
  "02_short.py": {
   "exit": 0,
   "out": "Latte: 7.0"
  },
  "02_space_error.py": {
   "exit": 1,
   "out": "  File \"order.py\", line 1\n    my price = 3.5\n       ^^^^^\nSyntaxError: invalid syntax"
  },
  "02_type.py": {
   "exit": 0,
   "out": "<class 'str'>\n<class 'float'>\n<class 'int'>"
  },
  "02_variables.py": {
   "exit": 0,
   "out": "2 x Latte = 7.00"
  },
  "03_challenge.py": {
   "exit": 0,
   "out": "Total? 24\nHow many people? 3\nEach person pays 8.00",
   "typed": [
    "24",
    "3"
   ]
  },
  "03_error.py": {
   "exit": 1,
   "out": "How many coffees? 2\nTraceback (most recent call last):\n  File \"order.py\", line 2, in <module>\n    total = quantity * 3.5\n            ~~~~~~~~~^~~~~\nTypeError: can't multiply sequence by non-int of type 'float'",
   "typed": [
    "2"
   ]
  },
  "03_first.py": {
   "exit": 0,
   "out": "Your name? Sara\nHello Sara!",
   "typed": [
    "Sara"
   ]
  },
  "03_fixed.py": {
   "exit": 0,
   "out": "How many coffees? 2\n7.0",
   "typed": [
    "2"
   ]
  },
  "03_float.py": {
   "exit": 0,
   "out": "Price? 2.5\n5.0",
   "typed": [
    "2.5"
   ]
  },
  "03_half_error.py": {
   "exit": 1,
   "out": "Price? 2.5\nTraceback (most recent call last):\n  File \"order.py\", line 1, in <module>\n    price = int(input(\"Price? \"))\nValueError: invalid literal for int() with base 10: '2.5'",
   "typed": [
    "2.5"
   ]
  },
  "03_input.py": {
   "exit": 0,
   "out": "Your name? Sara\nHow many coffees? 2\nThanks Sara! Total: 7.00",
   "typed": [
    "Sara",
    "2"
   ]
  },
  "03_int.py": {
   "exit": 0,
   "out": "How many coffees? 2\n6",
   "typed": [
    "2"
   ]
  },
  "03_nospace.py": {
   "exit": 0,
   "out": "Your name?Sara\nHello Sara!",
   "typed": [
    "Sara"
   ]
  },
  "03_text.py": {
   "exit": 0,
   "out": "How many coffees? 2\n222",
   "typed": [
    "2"
   ]
  },
  "03_type.py": {
   "exit": 0,
   "out": "How many coffees? 2\n<class 'str'>\n<class 'int'>",
   "typed": [
    "2"
   ]
  },
  "04_challenge.py": {
   "exit": 0,
   "out": "We are closed"
  },
  "04_error.py": {
   "exit": 1,
   "out": "  File \"discount.py\", line 3\n    print(\"Discount!\")\n    ^^^^^\nIndentationError: expected an indented block after 'if' statement on line 2"
  },
  "04_if.py": {
   "exit": 0,
   "out": "To pay: 22"
  },
  "05_challenge.py": {
   "exit": 0,
   "out": "Ready in 3 min\nReady in 2 min\nReady in 1 min\nYour coffee is ready!"
  },
  "05_error.py": {
   "exit": 0,
   "out": "Coffee 1: stamp\nCoffee 2: stamp\nCoffee 3: stamp\nCoffee 4: stamp"
  },
  "05_loops.py": {
   "exit": 0,
   "out": "Coffee 1: stamp\nCoffee 2: stamp\nCoffee 3: stamp\nCoffee 4: stamp\nCoffee 5: stamp\nThe next one is free!"
  },
  "05_while.py": {
   "exit": 0,
   "out": "Add a drink (or done): Latte\nAdd a drink (or done): Tea\nAdd a drink (or done): done\nOrder closed",
   "typed": [
    "Latte",
    "Tea",
    "done"
   ]
  },
  "06_challenge.py": {
   "exit": 0,
   "out": "Most expensive: 4.0\nTotal: 9.5"
  },
  "06_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"order.py\", line 2, in <module>\n    print(order[2])\n          ~~~~~^^^\nIndexError: list index out of range"
  },
  "06_lists.py": {
   "exit": 0,
   "out": "- Latte\n- Cake\n2 items"
  },
  "07_challenge.py": {
   "exit": 0,
   "out": "Latte: 3.50\nTea: 2.00\nJuice: 3.00"
  },
  "07_dictionaries.py": {
   "exit": 0,
   "out": "Total: 7.50"
  },
  "07_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"menu.py\", line 2, in <module>\n    print(menu[\"Juice\"])\n          ~~~~^^^^^^^^^\nKeyError: 'Juice'"
  },
  "08_challenge.py": {
   "exit": 0,
   "out": "8.5\n9.5"
  },
  "08_error.py": {
   "exit": 0,
   "out": "None"
  },
  "08_functions.py": {
   "exit": 0,
   "out": "7.5\n6.0"
  },
  "09_challenge.py": {
   "exit": 0,
   "out": "What would you like? Juice\nSorry, no Juice today",
   "typed": [
    "Juice"
   ]
  },
  "09_error.py": {
   "exit": 1,
   "out": "How many coffees? two\nTraceback (most recent call last):\n  File \"order.py\", line 1, in <module>\n    quantity = int(input(\"How many coffees? \"))\nValueError: invalid literal for int() with base 10: 'two'",
   "typed": [
    "two"
   ]
  },
  "09_errors.py": {
   "exit": 0,
   "out": "How many coffees? two\nPlease type a number, like 2\nHow many coffees? 2\n2 coffees, coming up!",
   "typed": [
    "two",
    "2"
   ]
  },
  "10_challenge.py": {
   "exit": 0,
   "out": "1 sales saved"
  },
  "10_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"receipt.py\", line 1, in <module>\n    with open(\"reciept.txt\") as file:\n         ~~~~^^^^^^^^^^^^^^^\nFileNotFoundError: [Errno 2] No such file or directory: 'reciept.txt'"
  },
  "10_files.py": {
   "exit": 0,
   "out": "Latte\nCake"
  },
  "11_challenge.py": {
   "exit": 0,
   "out": "Drink of the day: Tea"
  },
  "11_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"receipt.py\", line 1, in <module>\n    import cafe_tolls\nModuleNotFoundError: No module named 'cafe_tolls'. Did you mean: 'cafe_tools'?"
  },
  "11_libraries.py": {
   "exit": 0,
   "out": "Receipt of 2027-01-15\nTotal: 7.5\nLucky number: 47"
  },
  "12_cafe.py": {
   "exit": 0,
   "out": "Latte     3.50\nTea       2.00\nCake      4.00\nAdd an item (or done): latte\nAdd an item (or done): juice\nSorry, no Juice today\nAdd an item (or done): cake\nAdd an item (or done): done\nLatte     3.50\nCake      4.00\nTOTAL     7.50\nReceipt saved. See you soon!",
   "typed": [
    "latte",
    "juice",
    "cake",
    "done"
   ]
  }
 },
 "code": {
  "01_capital.py": "Print(\"Welcome to the café!\")",
  "01_challenge.py": "print(\"=\" * 20)\nprint(\"    PYTHON CAFÉ\")\nprint(\"=\" * 20)",
  "01_change.py": "# My first program\nprint(\"Welcome, Sara!\")\nprint(\"Open from 8 to 18\")",
  "01_error.py": "# My first program\nprint(\"Welcome to the café!)\nprint(\"Open from 8 to 18\")",
  "01_first_program.py": "# My first program\nprint(\"Welcome to the café!\")\nprint(\"Open from 8 to 18\")",
  "01_repeat.py": "# My first program\nprint(\"Welcome, Sara!\")\nprint(\"=\" * 20)",
  "01_swap.py": "# My first program\nprint(\"Open from 8 to 18\")\nprint(\"Welcome to the café!\")",
  "02_challenge.py": "drink = \"Latte\"\nprice = 3.5\ncake = 4.0\ntotal = price + cake\nprint(f\"{drink} + cake = {total:.2f}\")",
  "02_change.py": "drink = \"Latte\"\nprice = 3.5\nquantity = 3\ntotal = price * quantity\nprint(f\"{quantity} x {drink} = {total:.2f}\")",
  "02_decimals.py": "total = 7.0\nprint(f\"Total: {total}\")\nprint(f\"Total: {total:.2f}\")",
  "02_digit_error.py": "2price = 3.5",
  "02_error.py": "price = 3.5\nprint(pric)",
  "02_fixed.py": "price = 3.5\nprint(price)",
  "02_late.py": "price = 3.5\nquantity = 2\ntotal = price * quantity\nquantity = 5\nprint(total)",
  "02_nof.py": "drink = \"Latte\"\nquantity = 2\nprint(\"{quantity} x {drink}\")",
  "02_quotes.py": "price = 3.5\nprint(price)\nprint(\"price\")",
  "02_short.py": "drink = \"Latte\"\nprice = 3.5\nquantity = 2\ntotal = price * quantity\nprint(f\"{drink}: {total}\")",
  "02_space_error.py": "my price = 3.5",
  "02_type.py": "drink = \"Latte\"\nprice = 3.5\nquantity = 2\nprint(type(drink))\nprint(type(price))\nprint(type(quantity))",
  "02_variables.py": "drink = \"Latte\"\nprice = 3.5\nquantity = 2\ntotal = price * quantity\nprint(f\"{quantity} x {drink} = {total:.2f}\")",
  "03_challenge.py": "total = float(input(\"Total? \"))\npeople = int(input(\"How many people? \"))\nprint(f\"Each person pays {total / people:.2f}\")",
  "03_error.py": "quantity = input(\"How many coffees? \")\ntotal = quantity * 3.5",
  "03_first.py": "name = input(\"Your name? \")\nprint(f\"Hello {name}!\")",
  "03_fixed.py": "quantity = int(input(\"How many coffees? \"))\ntotal = quantity * 3.5\nprint(total)",
  "03_float.py": "price = float(input(\"Price? \"))\nprint(price * 2)",
  "03_half_error.py": "price = int(input(\"Price? \"))\nprint(price * 2)",
  "03_input.py": "name = input(\"Your name? \")\nquantity = int(input(\"How many coffees? \"))\ntotal = quantity * 3.5\nprint(f\"Thanks {name}! Total: {total:.2f}\")",
  "03_int.py": "quantity = int(input(\"How many coffees? \"))\nprint(quantity * 3)",
  "03_nospace.py": "name = input(\"Your name?\")\nprint(f\"Hello {name}!\")",
  "03_text.py": "quantity = input(\"How many coffees? \")\nprint(quantity * 3)",
  "03_type.py": "answer = input(\"How many coffees? \")\nprint(type(answer))\nprint(type(int(answer)))",
  "04_challenge.py": "hour = 19\nif hour >= 8 and hour < 18:\n    print(\"We are open\")\nelse:\n    print(\"We are closed\")",
  "04_error.py": "total = 24\nif total >= 20:\nprint(\"Discount!\")",
  "04_if.py": "total = 24\n\nif total >= 30:\n    discount = 5\nelif total >= 20:\n    discount = 2\nelse:\n    discount = 0\n\nprint(f\"To pay: {total - discount}\")",
  "05_challenge.py": "for minute in range(3, 0, -1):\n    print(f\"Ready in {minute} min\")\nprint(\"Your coffee is ready!\")",
  "05_error.py": "for coffee in range(1, 5):\n    print(f\"Coffee {coffee}: stamp\")",
  "05_loops.py": "for coffee in range(1, 6):\n    print(f\"Coffee {coffee}: stamp\")\nprint(\"The next one is free!\")",
  "05_while.py": "answer = \"\"\nwhile answer != \"done\":\n    answer = input(\"Add a drink (or done): \")\nprint(\"Order closed\")",
  "06_challenge.py": "prices = [3.5, 4.0, 2.0]\nprint(\"Most expensive:\", max(prices))\nprint(\"Total:\", sum(prices))",
  "06_error.py": "order = [\"Latte\", \"Cake\"]\nprint(order[2])",
  "06_lists.py": "order = [\"Latte\", \"Tea\"]\norder.append(\"Cake\")\norder.remove(\"Tea\")\n\nfor item in order:\n    print(\"-\", item)\nprint(len(order), \"items\")",
  "07_challenge.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\nmenu[\"Juice\"] = 3.0\nfor name, price in menu.items():\n    print(f\"{name}: {price:.2f}\")",
  "07_dictionaries.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0}\norder = [\"Latte\", \"Cake\"]\n\ntotal = 0\nfor item in order:\n    total = total + menu[item]\nprint(f\"Total: {total:.2f}\")",
  "07_error.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\nprint(menu[\"Juice\"])",
  "08_challenge.py": "def add_tip(total, tip=1):\n    return total + tip\n\nprint(add_tip(7.5))\nprint(add_tip(7.5, tip=2))",
  "08_error.py": "def add_tip(total):\n    total = total + 1\n\nprint(add_tip(7.5))",
  "08_functions.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0}\n\ndef get_total(order):\n    total = 0\n    for item in order:\n        total = total + menu[item]\n    return total\n\nprint(get_total([\"Latte\", \"Cake\"]))\nprint(get_total([\"Tea\", \"Tea\", \"Tea\"]))",
  "09_challenge.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\nitem = input(\"What would you like? \")\ntry:\n    print(f\"{item}: {menu[item]:.2f}\")\nexcept KeyError:\n    print(f\"Sorry, no {item} today\")",
  "09_error.py": "quantity = int(input(\"How many coffees? \"))",
  "09_errors.py": "while True:\n    try:\n        quantity = int(input(\"How many coffees? \"))\n        break\n    except ValueError:\n        print(\"Please type a number, like 2\")\n\nprint(f\"{quantity} coffees, coming up!\")",
  "10_challenge.py": "with open(\"sales.txt\", \"a\") as file:\n    file.write(\"7.50\\n\")\nwith open(\"sales.txt\") as file:\n    print(len(file.readlines()), \"sales saved\")",
  "10_error.py": "with open(\"reciept.txt\") as file:\n    print(file.read())",
  "10_files.py": "order = [\"Latte\", \"Cake\"]\n\nwith open(\"receipt.txt\", \"w\") as file:\n    for item in order:\n        file.write(item + \"\\n\")\n\nwith open(\"receipt.txt\") as file:\n    print(file.read())",
  "11_challenge.py": "import random\n\ndrinks = [\"Latte\", \"Tea\", \"Mocha\"]\nprint(\"Drink of the day:\", random.choice(drinks))",
  "11_error.py": "import cafe_tolls",
  "11_libraries.py": "import random\nfrom datetime import date\nfrom cafe_tools import get_total\n\nprint(\"Receipt of\", date(2027, 1, 15))\nprint(\"Total:\", get_total([\"Latte\", \"Cake\"]))\nprint(\"Lucky number:\", random.randint(1, 100))",
  "12_cafe.py": "MENU = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0}\n\n\ndef show_menu():\n    for name, price in MENU.items():\n        print(f\"{name:<8}{price:>6.2f}\")\n\n\ndef take_order():\n    order = []\n    while True:\n        item = input(\"Add an item (or done): \").strip().title()\n        if item == \"Done\":\n            return order\n        if item in MENU:\n            order.append(item)\n        else:\n            print(f\"Sorry, no {item} today\")\n\n\ndef make_receipt(order):\n    lines = [f\"{item:<8}{MENU[item]:>6.2f}\" for item in order]\n    total = sum(MENU[item] for item in order)\n    lines.append(f\"{'TOTAL':<8}{total:>6.2f}\")\n    return \"\\n\".join(lines)\n\n\nshow_menu()\nreceipt = make_receipt(take_order())\nprint(receipt)\n\nwith open(\"receipt.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(receipt)\nprint(\"Receipt saved. See you soon!\")"
 }
};
