import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/*
// Definition for Employee.
class Employee {
    public int id;
    public int importance;
    public List<Integer> subordinates;
};
*/

class Solution {
    public int getImportance(List<Employee> employees, int id) {
        Map<Integer, Employee> byId = new HashMap<>();
        for (Employee employee : employees) {
            byId.put(employee.id, employee);
        }

        Deque<Integer> pending = new ArrayDeque<>();
        pending.push(id);
        int total = 0;
        while (!pending.isEmpty()) {
            Employee employee = byId.get(pending.pop());
            total += employee.importance;
            for (int report : employee.subordinates) pending.push(report);
        }
        return total;
    }
}
