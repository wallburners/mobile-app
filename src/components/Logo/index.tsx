import { useState } from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { theme } from '../../utils/theme';
import config from '../../utils/Config';

function Logo() {
  const [clicCount, setClicCount] = useState(1);

  return (
    <SafeAreaView>
      <TouchableOpacity onPress={() => setClicCount(clicCount + 1)} >
        <Image
          style={styles.logo}
          source={require(`../../img/logo.png`)}
        />
        { clicCount % 6 === 0 && (
          <Text style={styles.text}>{JSON.stringify(config)}</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logo: {
    backgroundColor: theme.backgroundColor,
  },
  text: {
    color: theme.fontColor,
  },
});

export default Logo;
