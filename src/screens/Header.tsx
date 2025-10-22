import React from 'react';
import { View, StyleSheet, StatusBar, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from "react-native-vector-icons/Ionicons";

export default function Header() {
  return (
    <LinearGradient
      colors={['#4f46e5', '#6a5af9']} // deep luxury gradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#1f1c2c" />

      <View style={styles.row}>
        {/* Left Section */}
        <View>
          <Text style={styles.firstText}>Welcome back,</Text>
          <Text style={styles.headerText}>Mohamed</Text>
        </View>

        {/* Right Section */}
        <View style={styles.goldBadge}>
          <Ionicons name="crown" size={16} color="#FFD700" style={styles.iconGlow} />
          <Text style={styles.goldText}>Gold 11,001</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: StatusBar.currentHeight,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  firstText: {
    fontSize: 15,
    color: '#ffffff',
    fontWeight: '400',
    letterSpacing: 0.3,
  },
  headerText: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  goldBadge: {
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    borderColor: 'rgba(255, 215, 0, 0.6)',
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    shadowColor: '#FFD700',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  goldText: {
    color: '#FFD700',
    fontWeight: '700',
    fontSize: 15,
    marginLeft: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.35)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  iconGlow: {
    textShadowColor: 'rgba(255, 215, 0, 0.6)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
});
