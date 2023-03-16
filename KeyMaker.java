import java.io.RandomAccessFile;
import java.nio.channels.FileChannel;
import java.nio.ByteBuffer;

class KeyMaker {
    public static void main(String[] args) throws Exception {
        final String fileName = args[0];
        RandomAccessFile aFile = new RandomAccessFile(fileName, "r");
        FileChannel inChannel = aFile.getChannel();

        long fileSize = inChannel.size();
        ByteBuffer buffer = ByteBuffer.allocate((int) fileSize);
        inChannel.read(buffer);
        byte[] array = buffer.array();
        for (int i = 1; i < args.length; i++) {
          final byte lookingFor = (byte) Integer.parseInt(args[i], 16);
          boolean found = false;
          for (int j = 0; j < fileSize && !found; j++) {
            if (array[j] == lookingFor) {
              System.out.println(j);
              found = true;
            }
          }
          if (!found) {
              System.out.println("Could not find " + args[i]);
          }
        }
    }
}
