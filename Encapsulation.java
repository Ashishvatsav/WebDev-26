import java.util.*;

public class Encapsulation {
    public static void main(String[] args) {
        Student s = new Student();
        s.setdetails(95, "Ashish", "CSE");
        s.getdetails();
    }
}

class Student {
    private int marks;
    String name;
    String dept;

    public void setdetails(int marks, String name, String dept) {
        this.marks = marks;
        this.name = name;
        this.dept = dept;
    }

    public void getdetails() {
        System.out.println("Marks: " + marks);
        System.out.println("Name: " + name);
        System.out.println("Dept: " + dept);
    }
}