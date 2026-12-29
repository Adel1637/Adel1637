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
  "04_and.py": {
   "exit": 0,
   "out": "Free cookie!"
  },
  "04_big.py": {
   "exit": 0,
   "out": "To pay: 30"
  },
  "04_challenge.py": {
   "exit": 0,
   "out": "We are closed"
  },
  "04_compare.py": {
   "exit": 0,
   "out": "True\nFalse\nTrue"
  },
  "04_else.py": {
   "exit": 0,
   "out": "No discount yet"
  },
  "04_equal_error.py": {
   "exit": 1,
   "out": "  File \"discount.py\", line 2\n    if total = 20:\n       ^^^^^^^^^^\nSyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?"
  },
  "04_error.py": {
   "exit": 1,
   "out": "  File \"discount.py\", line 3\n    print(\"Discount!\")\n    ^^^^^\nIndentationError: expected an indented block after 'if' statement on line 2"
  },
  "04_first.py": {
   "exit": 0,
   "out": "You get a discount\nThank you!"
  },
  "04_fixed.py": {
   "exit": 0,
   "out": "Discount!"
  },
  "04_if.py": {
   "exit": 0,
   "out": "To pay: 22"
  },
  "04_low.py": {
   "exit": 0,
   "out": "Thank you!"
  },
  "04_order.py": {
   "exit": 0,
   "out": "To pay: 33"
  },
  "05_challenge.py": {
   "exit": 0,
   "out": "Ready in 3 min\nReady in 2 min\nReady in 1 min\nYour coffee is ready!"
  },
  "05_copy.py": {
   "exit": 0,
   "out": "Coffee 1: stamp\nCoffee 2: stamp\nCoffee 3: stamp\nCoffee 4: stamp\nCoffee 5: stamp"
  },
  "05_endless.py": {
   "exit": -2,
   "out": "Stamps: 0\nStamps: 0\nStamps: 0\nStamps: 0\nStamps: 0\nStamps: 0\nStamps: 0\nStamps: 0"
  },
  "05_error.py": {
   "exit": 0,
   "out": "Coffee 1: stamp\nCoffee 2: stamp\nCoffee 3: stamp\nCoffee 4: stamp"
  },
  "05_first.py": {
   "exit": 0,
   "out": "Coffee 1: stamp\nCoffee 2: stamp\nCoffee 3: stamp\nThank you!"
  },
  "05_inside.py": {
   "exit": 0,
   "out": "Coffee 1: stamp\nThank you!\nCoffee 2: stamp\nThank you!\nCoffee 3: stamp\nThank you!"
  },
  "05_loops.py": {
   "exit": 0,
   "out": "Coffee 1: stamp\nCoffee 2: stamp\nCoffee 3: stamp\nCoffee 4: stamp\nCoffee 5: stamp\nThe next one is free!"
  },
  "05_range.py": {
   "exit": 0,
   "out": "0\n1\n2"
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
  "05_while_count.py": {
   "exit": 0,
   "out": "Stamps: 1\nStamps: 2\nStamps: 3"
  },
  "06_challenge.py": {
   "exit": 0,
   "out": "Most expensive: 4.0\nTotal: 9.5"
  },
  "06_edit.py": {
   "exit": 0,
   "out": "['Latte', 'Cake']"
  },
  "06_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"order.py\", line 2, in <module>\n    print(order[2])\n          ~~~~~^^^\nIndexError: list index out of range"
  },
  "06_first.py": {
   "exit": 0,
   "out": "Latte\n3"
  },
  "06_fixed.py": {
   "exit": 0,
   "out": "Cake"
  },
  "06_in.py": {
   "exit": 0,
   "out": "One fork, please"
  },
  "06_last.py": {
   "exit": 0,
   "out": "Cake\nCake"
  },
  "06_lists.py": {
   "exit": 0,
   "out": "- Latte\n- Cake\n2 items"
  },
  "06_loop.py": {
   "exit": 0,
   "out": "- Latte\n- Tea\n- Cake"
  },
  "06_remove_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"order.py\", line 2, in <module>\n    order.remove(\"Juice\")\n    ~~~~~~~~~~~~^^^^^^^^^\nValueError: list.remove(x): x not in list"
  },
  "06_replace.py": {
   "exit": 0,
   "out": "['Latte', 'Juice', 'Cake']"
  },
  "06_safe.py": {
   "exit": 0,
   "out": "['Latte', 'Cake']"
  },
  "07_case_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"menu.py\", line 2, in <module>\n    print(menu[\"latte\"])\n          ~~~~^^^^^^^^^\nKeyError: 'latte'"
  },
  "07_challenge.py": {
   "exit": 0,
   "out": "Latte: 3.50\nTea: 2.00\nJuice: 3.00"
  },
  "07_dictionaries.py": {
   "exit": 0,
   "out": "Total: 7.50"
  },
  "07_edit.py": {
   "exit": 0,
   "out": "{'Latte': 3.5, 'Tea': 2.5, 'Cake': 4.0}"
  },
  "07_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"menu.py\", line 2, in <module>\n    print(menu[\"Juice\"])\n          ~~~~^^^^^^^^^\nKeyError: 'Juice'"
  },
  "07_first.py": {
   "exit": 0,
   "out": "3.5"
  },
  "07_get.py": {
   "exit": 0,
   "out": "not on the menu"
  },
  "07_in.py": {
   "exit": 0,
   "out": "True\nFalse"
  },
  "07_items.py": {
   "exit": 0,
   "out": "Latte 3.5\nTea 2.0"
  },
  "08_arg_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"cafe.py\", line 4, in <module>\n    print(get_total(3.5))\n          ~~~~~~~~~^^^^^\nTypeError: get_total() missing 1 required positional argument: 'quantity'"
  },
  "08_challenge.py": {
   "exit": 0,
   "out": "8.5\n9.5"
  },
  "08_default.py": {
   "exit": 0,
   "out": "3.5\n7.0"
  },
  "08_error.py": {
   "exit": 0,
   "out": "None"
  },
  "08_first.py": {
   "exit": 0,
   "out": "Hello Sara!\nHello Omar!"
  },
  "08_fixed.py": {
   "exit": 0,
   "out": "8.5"
  },
  "08_functions.py": {
   "exit": 0,
   "out": "7.5\n6.0"
  },
  "08_nocall.py": {
   "exit": 0,
   "out": ""
  },
  "08_return.py": {
   "exit": 0,
   "out": "7.0"
  },
  "09_bare.py": {
   "exit": 0,
   "out": "How many coffees? 2\nPlease type a number, like 2",
   "typed": [
    "2"
   ]
  },
  "09_challenge.py": {
   "exit": 0,
   "out": "What would you like? Juice\nSorry, no Juice today",
   "typed": [
    "Juice"
   ]
  },
  "09_challenge_ok.py": {
   "exit": 0,
   "out": "What would you like? Latte\nLatte: 3.50",
   "typed": [
    "Latte"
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
  "09_first.py": {
   "exit": 0,
   "out": "How many coffees? two\nPlease type a number, like 2",
   "typed": [
    "two"
   ]
  },
  "09_first_ok.py": {
   "exit": 0,
   "out": "How many coffees? 2\n2 coffees, coming up!",
   "typed": [
    "2"
   ]
  },
  "09_typo_error.py": {
   "exit": 1,
   "out": "How many coffees? 2\nTraceback (most recent call last):\n  File \"order.py\", line 3, in <module>\n    print(quantty, \"coffees\")\n          ^^^^^^^\nNameError: name 'quantty' is not defined. Did you mean: 'quantity'?",
   "typed": [
    "2"
   ]
  },
  "10_add.py": {
   "exit": 0,
   "out": "",
   "made": {
    "receipt.txt": "Latte\nCake\nTea\n"
   }
  },
  "10_challenge.py": {
   "exit": 0,
   "out": "Sales saved: 1",
   "made": {
    "sales.txt": "7.50\n"
   }
  },
  "10_challenge_again.py": {
   "exit": 0,
   "out": "Sales saved: 2",
   "made": {
    "sales.txt": "7.50\n7.50\n"
   }
  },
  "10_erase.py": {
   "exit": 0,
   "out": "",
   "made": {
    "receipt.txt": "Tea\n"
   }
  },
  "10_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"receipt.py\", line 1, in <module>\n    with open(\"reciept.txt\") as file:\n         ~~~~^^^^^^^^^^^^^^^\nFileNotFoundError: [Errno 2] No such file or directory: 'reciept.txt'",
   "made": {
    "receipt.txt": "Latte\nCake\n"
   }
  },
  "10_files.py": {
   "exit": 0,
   "out": "Latte\nCake",
   "made": {
    "receipt.txt": "Latte\nCake\n"
   }
  },
  "10_first.py": {
   "exit": 0,
   "out": "Saved",
   "made": {
    "receipt.txt": "Latte\nCake\n"
   }
  },
  "10_fixed.py": {
   "exit": 0,
   "out": "Latte\nCake",
   "made": {
    "receipt.txt": "Latte\nCake\n"
   }
  },
  "10_lines.py": {
   "exit": 0,
   "out": "- Latte\n- Cake",
   "made": {
    "receipt.txt": "Latte\nCake\n"
   }
  },
  "10_read.py": {
   "exit": 0,
   "out": "Latte\nCake",
   "made": {
    "receipt.txt": "Latte\nCake\n"
   }
  },
  "10_stuck.py": {
   "exit": 0,
   "out": "Saved",
   "made": {
    "receipt.txt": "LatteCake"
   }
  },
  "11_challenge.py": {
   "exit": 0,
   "out": "Drink of the day: Latte"
  },
  "11_date.py": {
   "exit": 0,
   "out": "2026-12-29"
  },
  "11_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"receipt.py\", line 1, in <module>\n    import cafe_tolls\nModuleNotFoundError: No module named 'cafe_tolls'. Did you mean: 'cafe_tools'?"
  },
  "11_first.py": {
   "exit": 0,
   "out": "3"
  },
  "11_fixed.py": {
   "exit": 0,
   "out": "2.0"
  },
  "11_libraries.py": {
   "exit": 0,
   "out": "Receipt of 2027-01-15\nTotal: 7.5\nLucky number: 1"
  },
  "11_own.py": {
   "exit": 0,
   "out": "7.5"
  },
  "11_shadow_error.py": {
   "exit": 1,
   "out": "Traceback (most recent call last):\n  File \"random.py\", line 1, in <module>\n    import random\n  File \"random.py\", line 2, in <module>\n    print(random.randint(1, 6))\n          ^^^^^^^^^^^^^^\nAttributeError: module 'random' has no attribute 'randint' (consider renaming 'random.py' since it has the same name as the standard library module named 'random' and prevents importing that standard library module)"
  },
  "12_cafe.py": {
   "exit": 0,
   "out": "Latte     3.50\nTea       2.00\nCake      4.00\nAdd an item (or done): latte\nAdd an item (or done): juice\nSorry, no Juice today\nAdd an item (or done): cake\nAdd an item (or done): done\nLatte     3.50\nCake      4.00\nTOTAL     7.50\nReceipt saved. See you soon!",
   "made": {
    "receipt.txt": "Latte     3.50\nCake      4.00\nTOTAL     7.50"
   },
   "typed": [
    "latte",
    "juice",
    "cake",
    "done"
   ]
  },
  "12_challenge.py": {
   "exit": 0,
   "out": "Latte     3.50\nTea       2.00\nCake      4.00\nJuice     3.00\nAdd an item (or done): juice\nAdd an item (or done): cake\nAdd an item (or done): latte\nAdd an item (or done): done\nJuice     3.00\nCake      4.00\nLatte     3.50\nTOTAL     9.50\nReceipt saved. See you soon!",
   "made": {
    "receipt.txt": "Juice     3.00\nCake      4.00\nLatte     3.50\nTOTAL     9.50"
   },
   "typed": [
    "juice",
    "cake",
    "latte",
    "done"
   ]
  },
  "12_menu.py": {
   "exit": 0,
   "out": "Latte     3.50\nTea       2.00\nCake      4.00"
  },
  "12_order.py": {
   "exit": 0,
   "out": "Add an item (or done): latte\nAdd an item (or done): juice\nSorry, no Juice today\nAdd an item (or done): cake\nAdd an item (or done): done\n['Latte', 'Cake']",
   "typed": [
    "latte",
    "juice",
    "cake",
    "done"
   ]
  },
  "12_receipt.py": {
   "exit": 0,
   "out": "Latte     3.50\nCake      4.00\nTOTAL     7.50"
  },
  "12_unknown_error.py": {
   "exit": 1,
   "out": "Latte     3.50\nTea       2.00\nCake      4.00\nAdd an item (or done): latte\nAdd an item (or done): juice\nAdd an item (or done): done\nTraceback (most recent call last):\n  File \"cafe.py\", line 28, in <module>\n    receipt = make_receipt(take_order())\n  File \"cafe.py\", line 22, in make_receipt\n    text = text + f\"{item:<8}{MENU[item]:>6.2f}\\n\"\n                              ~~~~^^^^^^\nKeyError: 'Juice'",
   "typed": [
    "latte",
    "juice",
    "done"
   ]
  }
 },
 "pip": {
  "code": "import cowsay\n\ncowsay.cow(\"Coffee is ready!\")",
  "before": "Traceback (most recent call last):\n  File \"receipt.py\", line 1, in <module>\n    import cowsay\nModuleNotFoundError: No module named 'cowsay'",
  "pip": [
   "Collecting cowsay",
   "  Downloading cowsay-6.1-py3-none-any.whl.metadata (5.6 kB)",
   "Downloading cowsay-6.1-py3-none-any.whl (25 kB)",
   "Installing collected packages: cowsay",
   "Successfully installed cowsay-6.1"
  ],
  "run": [
   "  ________________",
   "| Coffee is ready! |",
   "  ================",
   "                \\",
   "                 \\",
   "                   ^__^",
   "                   (oo)\\_______",
   "                   (__)\\       )\\/\\",
   "                       ||----w |",
   "                       ||     ||"
  ]
 },
 "tools": "MENU = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0}\n\ndef get_total(order):\n    total = 0\n    for item in order:\n        total = total + MENU[item]\n    return total",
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
  "04_and.py": "total = 24\nmember = True\n\nif total >= 20 and member:\n    print(\"Free cookie!\")",
  "04_big.py": "total = 35\n\nif total >= 30:\n    discount = 5\nelif total >= 20:\n    discount = 2\nelse:\n    discount = 0\n\nprint(f\"To pay: {total - discount}\")",
  "04_challenge.py": "hour = 19\nif hour >= 8 and hour < 18:\n    print(\"We are open\")\nelse:\n    print(\"We are closed\")",
  "04_compare.py": "total = 20\n\nprint(total == 20)\nprint(total > 20)\nprint(total >= 20)",
  "04_else.py": "total = 12\n\nif total >= 20:\n    print(\"You get a discount\")\nelse:\n    print(\"No discount yet\")",
  "04_equal_error.py": "total = 24\nif total = 20:\n    print(\"Discount!\")",
  "04_error.py": "total = 24\nif total >= 20:\nprint(\"Discount!\")",
  "04_first.py": "total = 24\n\nif total >= 20:\n    print(\"You get a discount\")\n\nprint(\"Thank you!\")",
  "04_fixed.py": "total = 24\nif total >= 20:\n    print(\"Discount!\")",
  "04_if.py": "total = 24\n\nif total >= 30:\n    discount = 5\nelif total >= 20:\n    discount = 2\nelse:\n    discount = 0\n\nprint(f\"To pay: {total - discount}\")",
  "04_low.py": "total = 12\n\nif total >= 20:\n    print(\"You get a discount\")\n\nprint(\"Thank you!\")",
  "04_order.py": "total = 35\n\nif total >= 20:\n    discount = 2\nelif total >= 30:\n    discount = 5\nelse:\n    discount = 0\n\nprint(f\"To pay: {total - discount}\")",
  "05_challenge.py": "for minute in range(3, 0, -1):\n    print(f\"Ready in {minute} min\")\nprint(\"Your coffee is ready!\")",
  "05_copy.py": "print(\"Coffee 1: stamp\")\nprint(\"Coffee 2: stamp\")\nprint(\"Coffee 3: stamp\")\nprint(\"Coffee 4: stamp\")\nprint(\"Coffee 5: stamp\")",
  "05_endless.py": "stamps = 0\n\nwhile stamps < 3:\n    print(\"Stamps:\", stamps)",
  "05_error.py": "for coffee in range(1, 5):\n    print(f\"Coffee {coffee}: stamp\")",
  "05_first.py": "for coffee in range(1, 4):\n    print(f\"Coffee {coffee}: stamp\")\nprint(\"Thank you!\")",
  "05_inside.py": "for coffee in range(1, 4):\n    print(f\"Coffee {coffee}: stamp\")\n    print(\"Thank you!\")",
  "05_loops.py": "for coffee in range(1, 6):\n    print(f\"Coffee {coffee}: stamp\")\nprint(\"The next one is free!\")",
  "05_range.py": "for number in range(3):\n    print(number)",
  "05_while.py": "answer = \"\"\nwhile answer != \"done\":\n    answer = input(\"Add a drink (or done): \")\nprint(\"Order closed\")",
  "05_while_count.py": "stamps = 0\n\nwhile stamps < 3:\n    stamps = stamps + 1\n    print(\"Stamps:\", stamps)",
  "06_challenge.py": "prices = [3.5, 4.0, 2.0]\nprint(\"Most expensive:\", max(prices))\nprint(\"Total:\", sum(prices))",
  "06_edit.py": "order = [\"Latte\", \"Tea\"]\n\norder.append(\"Cake\")\norder.remove(\"Tea\")\nprint(order)",
  "06_error.py": "order = [\"Latte\", \"Cake\"]\nprint(order[2])",
  "06_first.py": "order = [\"Latte\", \"Tea\", \"Cake\"]\n\nprint(order[0])\nprint(len(order))",
  "06_fixed.py": "order = [\"Latte\", \"Cake\"]\nprint(order[1])",
  "06_in.py": "order = [\"Latte\", \"Tea\", \"Cake\"]\n\nif \"Cake\" in order:\n    print(\"One fork, please\")",
  "06_last.py": "order = [\"Latte\", \"Tea\", \"Cake\"]\n\nprint(order[2])\nprint(order[-1])",
  "06_lists.py": "order = [\"Latte\", \"Tea\"]\norder.append(\"Cake\")\norder.remove(\"Tea\")\n\nfor item in order:\n    print(\"-\", item)\nprint(len(order), \"items\")",
  "06_loop.py": "order = [\"Latte\", \"Tea\", \"Cake\"]\n\nfor item in order:\n    print(\"-\", item)",
  "06_remove_error.py": "order = [\"Latte\", \"Cake\"]\norder.remove(\"Juice\")",
  "06_replace.py": "order = [\"Latte\", \"Tea\", \"Cake\"]\n\norder[1] = \"Juice\"\nprint(order)",
  "06_safe.py": "order = [\"Latte\", \"Cake\"]\nif \"Juice\" in order:\n    order.remove(\"Juice\")\nprint(order)",
  "07_case_error.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\nprint(menu[\"latte\"])",
  "07_challenge.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\nmenu[\"Juice\"] = 3.0\nfor name, price in menu.items():\n    print(f\"{name}: {price:.2f}\")",
  "07_dictionaries.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0}\norder = [\"Latte\", \"Cake\"]\n\ntotal = 0\nfor item in order:\n    total = total + menu[item]\nprint(f\"Total: {total:.2f}\")",
  "07_edit.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\n\nmenu[\"Cake\"] = 4.0\nmenu[\"Tea\"] = 2.5\nprint(menu)",
  "07_error.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\nprint(menu[\"Juice\"])",
  "07_first.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\n\nprint(menu[\"Latte\"])",
  "07_get.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\nprint(menu.get(\"Juice\", \"not on the menu\"))",
  "07_in.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\n\nprint(\"Tea\" in menu)\nprint(\"Juice\" in menu)",
  "07_items.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\n\nfor name, price in menu.items():\n    print(name, price)",
  "08_arg_error.py": "def get_total(price, quantity):\n    return price * quantity\n\nprint(get_total(3.5))",
  "08_challenge.py": "def add_tip(total, tip=1):\n    return total + tip\n\nprint(add_tip(7.5))\nprint(add_tip(7.5, tip=2))",
  "08_default.py": "def get_total(price, quantity=1):\n    return price * quantity\n\nprint(get_total(3.5))\nprint(get_total(3.5, 2))",
  "08_error.py": "def add_tip(total):\n    total = total + 1\n\nprint(add_tip(7.5))",
  "08_first.py": "def greet(name):\n    print(f\"Hello {name}!\")\n\ngreet(\"Sara\")\ngreet(\"Omar\")",
  "08_fixed.py": "def add_tip(total):\n    total = total + 1\n    return total\n\nprint(add_tip(7.5))",
  "08_functions.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0}\n\ndef get_total(order):\n    total = 0\n    for item in order:\n        total = total + menu[item]\n    return total\n\nprint(get_total([\"Latte\", \"Cake\"]))\nprint(get_total([\"Tea\", \"Tea\", \"Tea\"]))",
  "08_nocall.py": "def greet(name):\n    print(f\"Hello {name}!\")",
  "08_return.py": "def get_total(price, quantity):\n    return price * quantity\n\ntotal = get_total(3.5, 2)\nprint(total)",
  "09_bare.py": "try:\n    quantity = int(input(\"How many coffees? \"))\n    print(quantty, \"coffees\")\nexcept:\n    print(\"Please type a number, like 2\")",
  "09_challenge.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\nitem = input(\"What would you like? \")\ntry:\n    print(f\"{item}: {menu[item]:.2f}\")\nexcept KeyError:\n    print(f\"Sorry, no {item} today\")",
  "09_challenge_ok.py": "menu = {\"Latte\": 3.5, \"Tea\": 2.0}\nitem = input(\"What would you like? \")\ntry:\n    print(f\"{item}: {menu[item]:.2f}\")\nexcept KeyError:\n    print(f\"Sorry, no {item} today\")",
  "09_error.py": "quantity = int(input(\"How many coffees? \"))",
  "09_errors.py": "while True:\n    try:\n        quantity = int(input(\"How many coffees? \"))\n        break\n    except ValueError:\n        print(\"Please type a number, like 2\")\n\nprint(f\"{quantity} coffees, coming up!\")",
  "09_first.py": "try:\n    quantity = int(input(\"How many coffees? \"))\n    print(f\"{quantity} coffees, coming up!\")\nexcept ValueError:\n    print(\"Please type a number, like 2\")",
  "09_first_ok.py": "try:\n    quantity = int(input(\"How many coffees? \"))\n    print(f\"{quantity} coffees, coming up!\")\nexcept ValueError:\n    print(\"Please type a number, like 2\")",
  "09_typo_error.py": "try:\n    quantity = int(input(\"How many coffees? \"))\n    print(quantty, \"coffees\")\nexcept ValueError:\n    print(\"Please type a number, like 2\")",
  "10_add.py": "with open(\"receipt.txt\", \"a\") as file:\n    file.write(\"Tea\\n\")",
  "10_challenge.py": "with open(\"sales.txt\", \"a\") as file:\n    file.write(\"7.50\\n\")\n\nwith open(\"sales.txt\") as file:\n    print(\"Sales saved:\", len(file.readlines()))",
  "10_challenge_again.py": "with open(\"sales.txt\", \"a\") as file:\n    file.write(\"7.50\\n\")\n\nwith open(\"sales.txt\") as file:\n    print(\"Sales saved:\", len(file.readlines()))",
  "10_erase.py": "with open(\"receipt.txt\", \"w\") as file:\n    file.write(\"Tea\\n\")",
  "10_error.py": "with open(\"reciept.txt\") as file:\n    print(file.read())",
  "10_files.py": "order = [\"Latte\", \"Cake\"]\n\nwith open(\"receipt.txt\", \"w\") as file:\n    for item in order:\n        file.write(item + \"\\n\")\n\nwith open(\"receipt.txt\") as file:\n    print(file.read())",
  "10_first.py": "with open(\"receipt.txt\", \"w\") as file:\n    file.write(\"Latte\\n\")\n    file.write(\"Cake\\n\")\n\nprint(\"Saved\")",
  "10_fixed.py": "with open(\"receipt.txt\") as file:\n    print(file.read())",
  "10_lines.py": "with open(\"receipt.txt\") as file:\n    for line in file:\n        print(\"-\", line.strip())",
  "10_read.py": "with open(\"receipt.txt\") as file:\n    print(file.read())",
  "10_stuck.py": "with open(\"receipt.txt\", \"w\") as file:\n    file.write(\"Latte\")\n    file.write(\"Cake\")\n\nprint(\"Saved\")",
  "11_challenge.py": "import random\n\ndrinks = [\"Latte\", \"Tea\", \"Mocha\"]\nprint(\"Drink of the day:\", random.choice(drinks))",
  "11_date.py": "from datetime import date\n\nprint(date.today())",
  "11_error.py": "import cafe_tolls",
  "11_first.py": "import random\n\nprint(random.randint(1, 6))",
  "11_fixed.py": "import cafe_tools\nprint(cafe_tools.get_total([\"Tea\"]))",
  "11_libraries.py": "import random\nfrom datetime import date\nfrom cafe_tools import get_total\n\nprint(\"Receipt of\", date(2027, 1, 15))\nprint(\"Total:\", get_total([\"Latte\", \"Cake\"]))\nprint(\"Lucky number:\", random.randint(1, 100))",
  "11_own.py": "from cafe_tools import get_total\n\nprint(get_total([\"Latte\", \"Cake\"]))",
  "11_shadow_error.py": "import random\nprint(random.randint(1, 6))",
  "12_cafe.py": "MENU = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0}\n\n\ndef show_menu():\n    for name, price in MENU.items():\n        print(f\"{name:<8}{price:>6.2f}\")\n\n\ndef take_order():\n    order = []\n    while True:\n        item = input(\"Add an item (or done): \").strip().title()\n        if item == \"Done\":\n            return order\n        if item in MENU:\n            order.append(item)\n        else:\n            print(f\"Sorry, no {item} today\")\n\n\ndef make_receipt(order):\n    text = \"\"\n    total = 0\n    for item in order:\n        text = text + f\"{item:<8}{MENU[item]:>6.2f}\\n\"\n        total = total + MENU[item]\n    return text + f\"TOTAL   {total:>6.2f}\"\n\n\nshow_menu()\nreceipt = make_receipt(take_order())\nprint(receipt)\n\nwith open(\"receipt.txt\", \"w\") as file:\n    file.write(receipt)\nprint(\"Receipt saved. See you soon!\")",
  "12_challenge.py": "MENU = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0,\n        \"Juice\": 3.0}\n\n\ndef show_menu():\n    for name, price in MENU.items():\n        print(f\"{name:<8}{price:>6.2f}\")\n\n\ndef take_order():\n    order = []\n    while True:\n        item = input(\"Add an item (or done): \").strip().title()\n        if item == \"Done\":\n            return order\n        if item in MENU:\n            order.append(item)\n        else:\n            print(f\"Sorry, no {item} today\")\n\n\ndef make_receipt(order):\n    text = \"\"\n    total = 0\n    for item in order:\n        text = text + f\"{item:<8}{MENU[item]:>6.2f}\\n\"\n        total = total + MENU[item]\n    if total >= 10:\n        total = total - 1\n    return text + f\"TOTAL   {total:>6.2f}\"\n\n\nshow_menu()\nreceipt = make_receipt(take_order())\nprint(receipt)\n\nwith open(\"receipt.txt\", \"w\") as file:\n    file.write(receipt)\nprint(\"Receipt saved. See you soon!\")",
  "12_menu.py": "MENU = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0}\n\n\ndef show_menu():\n    for name, price in MENU.items():\n        print(f\"{name:<8}{price:>6.2f}\")\n\n\nshow_menu()",
  "12_order.py": "MENU = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0}\n\n\ndef take_order():\n    order = []\n    while True:\n        item = input(\"Add an item (or done): \").strip().title()\n        if item == \"Done\":\n            return order\n        if item in MENU:\n            order.append(item)\n        else:\n            print(f\"Sorry, no {item} today\")\n\n\nprint(take_order())",
  "12_receipt.py": "MENU = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0}\n\n\ndef make_receipt(order):\n    text = \"\"\n    total = 0\n    for item in order:\n        text = text + f\"{item:<8}{MENU[item]:>6.2f}\\n\"\n        total = total + MENU[item]\n    return text + f\"TOTAL   {total:>6.2f}\"\n\n\nprint(make_receipt([\"Latte\", \"Cake\"]))",
  "12_unknown_error.py": "MENU = {\"Latte\": 3.5, \"Tea\": 2.0, \"Cake\": 4.0}\n\n\ndef show_menu():\n    for name, price in MENU.items():\n        print(f\"{name:<8}{price:>6.2f}\")\n\n\ndef take_order():\n    order = []\n    while True:\n        item = input(\"Add an item (or done): \").strip().title()\n        if item == \"Done\":\n            return order\n        order.append(item)\n\n\ndef make_receipt(order):\n    text = \"\"\n    total = 0\n    for item in order:\n        text = text + f\"{item:<8}{MENU[item]:>6.2f}\\n\"\n        total = total + MENU[item]\n    return text + f\"TOTAL   {total:>6.2f}\"\n\n\nshow_menu()\nreceipt = make_receipt(take_order())\nprint(receipt)\n\nwith open(\"receipt.txt\", \"w\") as file:\n    file.write(receipt)\nprint(\"Receipt saved. See you soon!\")"
 }
};
