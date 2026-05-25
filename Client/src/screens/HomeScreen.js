import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';

import LinearGradient from 'react-native-linear-gradient';

import MenuCard from '../components/MenuCard';
import { COLORS } from '../constants/colors';
const HomeScreen = ({ navigation }) => {
  return (
    <LinearGradient colors={['#020617', '#0F172A']} style={styles.container}>
      <StatusBar backgroundColor="#020617" barStyle="light-content" />

      <View style={styles.topSection}>
        <Text style={styles.logo}>🎰</Text>

        <Text style={styles.heading}>Machine Entry Manager</Text>

        <Text style={styles.subHeading}>
          Manage daily machine collections easily
        </Text>
      </View>

      <View style={styles.menuContainer}>
        <MenuCard
          icon="➕"
          title="Add Today's Entry"
          subtitle="Enter today's machine amounts"
          onPress={() => navigation.navigate('AddEntry')}
        />

        <MenuCard
          icon="📜"
          title="View History"
          subtitle="Check previous entries"
          onPress={() => navigation.navigate('History')}
        />
      </View>
    </LinearGradient>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 22,
    justifyContent: 'center',
  },
  topSection: {
    marginBottom: 60,
  },
  logo: {
    fontSize: 70,
    marginBottom: 20,
  },
  heading: {
    color: COLORS.white,
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 46,
  },
  subHeading: {
    color: COLORS.gray,
    fontSize: 16,
    marginTop: 12,
    lineHeight: 24,
  },
  menuContainer: {
    marginTop: 10,
  },
});
