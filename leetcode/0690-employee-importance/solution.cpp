#include <vector>
#include <unordered_map>
using namespace std;

/*
// Definition for Employee.
class Employee {
public:
    int id;
    int importance;
    vector<int> subordinates;
};
*/

class Solution {
public:
    int getImportance(const vector<Employee*>& employees, int id) {
        unordered_map<int, Employee*> byId;
        for (Employee* employee : employees) {
            byId.emplace(employee->id, employee);
        }

        vector<int> pending{id};
        int total = 0;
        while (!pending.empty()) {
            const Employee* employee = byId.at(pending.back());
            pending.pop_back();
            total += employee->importance;
            pending.insert(pending.end(), employee->subordinates.begin(), employee->subordinates.end());
        }
        return total;
    }
};
