import java.util.*;
public class ComparableComparator {
    public static void main(String[] args) {
        List<String> list = new ArrayList<>();
        list.add("Banana");
        list.add("Apple");
        list.add("Cherry");

        // Using Comparable (natural ordering)
        Collections.sort(list);
        System.out.println("Sorted using Comparable: " + list);

        // Using Comparator (custom ordering)
        Collections.sort(list, new Comparator<String>() {
            @Override
            public int compare(String s1, String s2) {
                return s2.compareTo(s1); // Reverse order
            }
        });
        System.out.println("Sorted using Comparator: " + list);
    }
}