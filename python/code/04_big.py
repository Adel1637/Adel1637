total = 35

if total >= 30:
    discount = 5
elif total >= 20:
    discount = 2
else:
    discount = 0

print(f"To pay: {total - discount}")
