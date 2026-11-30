import * as React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';

import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';
import MenuItems from './components/MenuItems';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <AppHeader />
      <MenuItems />
      <AppFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333333',
  },
});