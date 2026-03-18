

import java.io.*;

// Custom Exception
class MyException extends Exception {
    MyException(String msg) {
        super(msg);
    }
}

public class Main {

    public String publicMsg = "Public";
    private String privateMsg = "Private";
    protected String protectedMsg = "Protected";

    public static void main(String[] args) {

        try {
            String data = "Hi";

            if (data.length() < 3) {
                throw new MyException("Data too short");
            }

            // Write to file
            FileWriter fw = new FileWriter("test.txt");
            fw.write("Hello File");
            fw.close();

            // Read from file
            FileReader fr = new FileReader("test.txt");
            BufferedReader br = new BufferedReader(fr);

            String line;
            while ((line = br.readLine()) != null) {
                System.out.println(line);
            }

            br.close();

        } catch (MyException e) {
            System.out.println(e.getMessage());
        } catch (IOException e) {
            System.out.println("File error");
        } finally {
            System.out.println("Program finished");
        }
    }
}