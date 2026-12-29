menu = {"Latte": 3.5, "Tea": 2.0, "Cake": 4.0}
order = ["Latte", "Cake"]

total = 0
for item in order:
    total = total + menu[item]
print(f"Total: {total:.2f}")
