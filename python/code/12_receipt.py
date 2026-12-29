MENU = {"Latte": 3.5, "Tea": 2.0, "Cake": 4.0}


def make_receipt(order):
    text = ""
    total = 0
    for item in order:
        text = text + f"{item:<8}{MENU[item]:>6.2f}\n"
        total = total + MENU[item]
    return text + f"TOTAL   {total:>6.2f}"


print(make_receipt(["Latte", "Cake"]))
