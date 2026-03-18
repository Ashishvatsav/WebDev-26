import java.util.*;

public class Vehicle {
    abstract void start();

    abstract void stop();
}

class car extends Vehicle {
    void start() {
        System.out.println("Car starts at the push of a button");
    }

    void stop() {
        System.out.println("Car stops at the push of a button");
    }
}

class bike extends Vehicle {
    void start() {
        System.out.println("Bike starts with a kick");
    }
}