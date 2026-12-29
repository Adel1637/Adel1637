MENU = {"Latte": 3.5, "Tea": 2.0, "Cake": 4.0}


def show_menu():
    for name, price in MENU.items():
        print(f"{name:<8}{price:>6.2f}")


show_menu()
