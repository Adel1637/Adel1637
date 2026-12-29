import random
from datetime import date
from cafe_tools import get_total

print("Receipt of", date(2027, 1, 15))
print("Total:", get_total(["Latte", "Cake"]))
print("Lucky number:", random.randint(1, 100))
