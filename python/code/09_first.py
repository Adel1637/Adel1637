try:
    quantity = int(input("How many coffees? "))
    print(f"{quantity} coffees, coming up!")
except ValueError:
    print("Please type a number, like 2")
