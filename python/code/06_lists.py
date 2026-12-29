order = ["Latte", "Tea"]
order.append("Cake")
order.remove("Tea")

for item in order:
    print("-", item)
print(len(order), "items")
