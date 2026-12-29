while True:
    try:
        quantity = int(input("How many coffees? "))
        break
    except ValueError:
        print("Please type a number, like 2")

print(f"{quantity} coffees, coming up!")
