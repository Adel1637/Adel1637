with open("sales.txt", "a") as file:
    file.write("7.50\n")
with open("sales.txt") as file:
    print(len(file.readlines()), "sales saved")
