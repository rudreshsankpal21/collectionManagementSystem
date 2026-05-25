import React from 'react';
import { Text, StyleSheet, View, TouchableOpacity } from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../constants/colors';

const MenuCard = ({ title, subtitle, icon, onPress }) => {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <LinearGradient colors={['#1E293B', '#0F172A']} style={styles.card}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{icon}</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default MenuCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 22,
    borderRadius: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: 'rgba(245,158,11,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 18,
  },
  icon: {
    fontSize: 32,
  },
  title: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    color: COLORS.gray,
    marginTop: 6,
    fontSize: 14,
  },
});
