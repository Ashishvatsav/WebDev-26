import java.util.*;
public class Mapset {
    public static void main(String[] args) {
        Map<String, Integer> map = new HashMap<>();
        map.put("Ashish", 286);
        map.put("Sravan", 843);
        map.put("Satyarth", 123);
        System.out.println(map.get("Ashish"));
    }
}