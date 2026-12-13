import java.util.ArrayList;
import java.util.List;
import java.util.TreeSet;

class DinnerPlates {
    private final int capacity;
    private final List<List<Integer>> stacks = new ArrayList<>();
    private final TreeSet<Integer> available = new TreeSet<>();

    public DinnerPlates(int capacity) {
        this.capacity = capacity;
    }

    public void push(int val) {
        int index;
        if (available.isEmpty()) {
            index = stacks.size();
            stacks.add(new ArrayList<>());
        } else {
            index = available.first();
        }

        List<Integer> stack = stacks.get(index);
        stack.add(val);
        if (stack.size() == capacity) {
            available.remove(index);
        } else {
            available.add(index);
        }
    }

    public int pop() {
        return popAtStack(stacks.size() - 1);
    }

    public int popAtStack(int index) {
        if (index < 0 || index >= stacks.size() || stacks.get(index).isEmpty()) {
            return -1;
        }

        List<Integer> stack = stacks.get(index);
        int value = stack.remove(stack.size() - 1);
        available.add(index);
        while (!stacks.isEmpty() && stacks.get(stacks.size() - 1).isEmpty()) {
            int last = stacks.size() - 1;
            available.remove(last);
            stacks.remove(last);
        }
        return value;
    }
}
