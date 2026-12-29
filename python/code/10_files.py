order = ["Latte", "Cake"]

with open("receipt.txt", "w") as file:
    for item in order:
        file.write(item + "\n")

with open("receipt.txt") as file:
    print(file.read())
