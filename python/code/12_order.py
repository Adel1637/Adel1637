MENU = {"Latte": 3.5, "Tea": 2.0, "Cake": 4.0}


def take_order():
    order = []
    while True:
        item = input("Add an item (or done): ").strip().title()
        if item == "Done":
            return order
        if item in MENU:
            order.append(item)
        else:
            print(f"Sorry, no {item} today")


print(take_order())
