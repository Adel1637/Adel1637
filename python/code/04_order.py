total = 35

if total >= 20:
    discount = 2
elif total >= 30:
    discount = 5
else:
    discount = 0

print(f"To pay: {total - discount}")
