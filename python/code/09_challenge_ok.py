menu = {"Latte": 3.5, "Tea": 2.0}
item = input("What would you like? ")
try:
    print(f"{item}: {menu[item]:.2f}")
except KeyError:
    print(f"Sorry, no {item} today")
