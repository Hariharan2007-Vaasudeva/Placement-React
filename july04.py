# a = 1
# print(a)
# b = 2
# print(b)
# c = 3.23
# print(c)
# d = 'Hi'
# print(d)
# e = {1: 'A', 2: 'B', 3: 'C'}
# print(e)
# print(list(e.keys()))
# print(e.values())
# for i, j in e.items():
#     print(i, j)
# m = [1,2,3,2,2,3,4,5,6,7,8,9,9]
# print(freq := {i: m.count(i) for i in m})
# L = [1,0,2,3,1,2,4,5,6]
# new_l = [0,0,0,0,0,0,0]
# for i in L:
#     new_l[i] += 1
# print(new_l)

# S = set(L)
# for i in S:
#     print(i, L.count(i))





# from collections import Counter
# from typing import List
# freq = Counter(L)
# print(freq)

# l = [1,2,3]
# from itertools import permutations
# p = list(permutations(l))
# print(p)
# from itertools import combinations
# c = combinations(l,3)
# print(list(c))
# for i in range(1,4):
#     for j in combinations(l, i):
#         print(j)

# def function1(name):
#     print("HARI Mathura", name)
# function1("")

# class Class1():
#     def __init__(self,i):
#         self.i = i
#     def function1(self):
#         print(self.i)
#     def function2(self, j):
#         print(j)

# obj = Class1(10)
# obj.function1()

# d = {"name": "Vaasudevan Mathura",
#       "age": "no count",
#        "salary": "billion"}
# print(type(d))
# import json
# res = json.dumps(d)
# print(res)
# print(type(res))
import json
with open("user.json", "r") as file:
    data = json.load(file)
print(data)
print(type(data))