MENU = {"Latte": 3.5, "Tea": 2.0, "Cake": 4.0}

def get_total(order):
    return sum(MENU[item] for item in order)
