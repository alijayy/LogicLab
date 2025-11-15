import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import HomeScreen from './components/Home';

export default function App() {
  return (
    <View style={styles.container}>
      <HomeScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
