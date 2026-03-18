import java.util.*;

public class Main {
    public static void main(String[] args) {

        Deque<Integer> stack = new ArrayDeque<>();

        stack.push(20);
        stack.push(10);
        stack.push(30);

        stack.pop();

        System.out.println(stack.peek());
    }
}