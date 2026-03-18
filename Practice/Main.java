import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        char ch = sc.next().charAt(0);

        if ("aeiouAEIOU".indexOf(ch) != -1) {
            System.out.println("yes");
        } else {
            System.out.println("no");
        }
    }
}