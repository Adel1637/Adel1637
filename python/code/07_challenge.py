menu = {"Latte": 3.5, "Tea": 2.0}
menu["Juice"] = 3.0
for name, price in menu.items():
    print(f"{name}: {price:.2f}")
