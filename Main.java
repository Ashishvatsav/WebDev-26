import java.util.*;

abstract class Employee {
    String name;
    int eID;
    double baseSalary;
    int bonus;

    abstract void calcSalary();
}

class Manager extends Employee {

    void calcSalary() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the base salary: ");
        baseSalary = sc.nextDouble();
        bonus = 5000;

        System.out.println("Salary of the Manager: " + (baseSalary + bonus));
    }
}

class Developer extends Employee {

    void calcSalary() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter the base salary: ");
        baseSalary = sc.nextDouble();
        bonus = 3000;

        System.out.println("Salary of the Developer: " + (baseSalary + bonus));
    }
}

public class Main {
    public static void main(String[] args) {

        Manager m = new Manager();
        Developer d = new Developer();

        m.calcSalary();
        d.calcSalary();
    }
}