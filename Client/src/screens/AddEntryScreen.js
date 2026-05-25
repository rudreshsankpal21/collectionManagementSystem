import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';

import MachineInputCard from '../components/MachineInputCard';
import { COLORS } from '../constants/colors';

const AddEntryScreen = ({ navigation }) => {
  const [machineValues, setMachineValues] = useState({});

  const handleChange = (machine, value) => {
    setMachineValues({
      ...machineValues,
      [machine]: value,
    });
  };

  const handleSave = () => {
    Alert.alert('Success', 'Entry Saved Successfully');
  };

  return (
    <LinearGradient colors={['#020617', '#0F172A']} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <View>
          <Text style={styles.heading}>Today's Entries</Text>
          <Text style={styles.date}>24 May 2026</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {[...Array(14)].map((_, index) => (
          <MachineInputCard
            key={index}
            machineName={`Machine ${index + 1}`}
            value={machineValues[`machine${index + 1}`]}
            onChangeText={text => handleChange(`machine${index + 1}`, text)}
          />
        ))}
      </ScrollView>

      <TouchableOpacity activeOpacity={0.8} onPress={handleSave}>
        <LinearGradient colors={['#F59E0B', '#FBBF24']} style={styles.button}>
          <Text style={styles.buttonText}>SAVE ENTRY</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default AddEntryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  back: {
    color: COLORS.white,
    fontSize: 34,
    marginRight: 20,
  },
  heading: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '800',
  },
  date: {
    color: COLORS.gray,
    marginTop: 6,
    fontSize: 15,
  },
  button: {
    height: 62,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    elevation: 8,
  },
  buttonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
