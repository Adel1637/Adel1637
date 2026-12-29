menu = {"Latte": 3.5, "Tea": 2.0, "Cake": 4.0}

def get_total(order):
    total = 0
    for item in order:
        total = total + menu[item]
    return total

print(get_total(["Latte", "Cake"]))
print(get_total(["Tea", "Tea", "Tea"]))
