import java.util.Scanner;

public class Student {
    Scanner sc = new Scanner(System.in);
    int rollno;
    String name;
    String dept;
    float cgpa;

    void getdata() {
        System.out.println("Enter rollno: ");
        rollno = sc.nextInt();
        System.out.println("Enter name: ");
        name = sc.next();
        System.out.println("Enter dept: ");
        dept = sc.next();
        System.out.println("Enter cgpa: ");
        cgpa = sc.nextFloat();
    }

    void putdata() {
        System.out.println("Rollno: " + rollno);
        System.out.println("Name: " + name);
        System.out.println("Dept: " + dept);
        System.out.println("CGPA: " + cgpa);
    }

    public static void main(String[] args) {
        Student s1 = new Student();
        s1.getdata();
        s1.putdata();
    }
}
