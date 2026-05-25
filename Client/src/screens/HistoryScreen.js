import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';

import HistoryCard from '../components/HistoryCard';
import { COLORS } from '../constants/colors';

const HistoryScreen = ({ navigation }) => {
  return (
    <LinearGradient colors={['#020617', '#0F172A']} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <View>
          <Text style={styles.heading}>History</Text>
          <Text style={styles.subHeading}>View previous entries</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <HistoryCard date="24 May 2026" total="4450" />

        <HistoryCard date="23 May 2026" total="5120" />

        <HistoryCard date="22 May 2026" total="3980" />
      </ScrollView>
    </LinearGradient>
  );
};

export default HistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 26,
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
  subHeading: {
    color: COLORS.gray,
    marginTop: 6,
    fontSize: 15,
  },
});
