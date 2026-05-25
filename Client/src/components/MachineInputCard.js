import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

import { COLORS } from '../constants/colors';

const MachineInputCard = ({ machineName, value, onChangeText }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.machineName}>{machineName}</Text>

      <TextInput
        placeholder="Enter Amount"
        placeholderTextColor="#94A3B8"
        keyboardType="numeric"
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    padding: 18,
    borderRadius: 22,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  machineName: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  input: {
    backgroundColor: COLORS.input,
    borderRadius: 16,
    paddingHorizontal: 18,
    height: 58,
    color: COLORS.white,
    fontSize: 18,
  },
});
export default MachineInputCard;
