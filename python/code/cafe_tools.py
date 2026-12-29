MENU = {"Latte": 3.5, "Tea": 2.0, "Cake": 4.0}

def get_total(order):
    total = 0
    for item in order:
        total = total + MENU[item]
    return total
