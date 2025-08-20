import React from 'react';
import { SafeAreaView, StyleSheet, Text } from 'react-native';

export default function PostsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Posts Screen</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '700' },
});
