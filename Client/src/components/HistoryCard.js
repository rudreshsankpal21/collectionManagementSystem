import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { COLORS } from '../constants/colors';

const HistoryCard = ({ date, total }) => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.date}>{date}</Text>
        <Text style={styles.total}>₹ {total}</Text>
      </View>

      <Text style={styles.text}>Machine 1 : 1200</Text>
      <Text style={styles.text}>Machine 2 : 800</Text>
      <Text style={styles.text}>Machine 3 : 1500</Text>
      <Text style={styles.text}>Machine 4 : 950</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  date: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '700',
  },
  total: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '700',
  },
  text: {
    color: COLORS.gray,
    fontSize: 15,
    marginBottom: 8,
  },
});

export default HistoryCard;
