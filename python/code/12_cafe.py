MENU = {"Latte": 3.5, "Tea": 2.0, "Cake": 4.0}


def show_menu():
    for name, price in MENU.items():
        print(f"{name:<8}{price:>6.2f}")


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


def make_receipt(order):
    lines = [f"{item:<8}{MENU[item]:>6.2f}" for item in order]
    total = sum(MENU[item] for item in order)
    lines.append(f"{'TOTAL':<8}{total:>6.2f}")
    return "\n".join(lines)


show_menu()
receipt = make_receipt(take_order())
print(receipt)

with open("receipt.txt", "w", encoding="utf-8") as file:
    file.write(receipt)
print("Receipt saved. See you soon!")
