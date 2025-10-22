import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import React, { useCallback, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Foundation from 'react-native-vector-icons/Foundation';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Home = () => {
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = useCallback(() => {
    setRefreshing(true);

    // Simulate an API call or data reload
    setTimeout(() => {
      console.log("Profile data refreshed!");
      setRefreshing(false);
    }, 1500);
  }, []);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <StatusBar barStyle="light-content" backgroundColor="#1e3a8a" />
      <ScrollView showsVerticalScrollIndicator={false}
        refreshControl=
        {<RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={["#1e3a8a"]}
          tintColor="#1e3a8a"
        />
        }
      >
        {/* Hero Section */}
        <LinearGradient
          colors={['#1e3a8a', '#312e81']}
          style={styles.heroContainer}
        >
          <View style={styles.headerOverlay}>
            <View>
              <Text style={styles.firstText}>Welcome back,</Text>
              <Text style={styles.headerText}>Mohamed</Text>
            </View>
            <View style={styles.goldBadge}>
              <Foundation name="crown" size={18} color="#FFD700" style={styles.iconGlow} />
              <Text style={styles.goldText}>Gold 11,001</Text>
            </View>
          </View>

          {/* Gold Price Card */}
          <View style={styles.cardOverlay}>
            <MaterialCommunityIcons name="gold" size={45} color="#FFD700" />
            <View>
              <Text style={styles.priceLabel}>Live Gold Price</Text>
              <Text style={styles.priceValue}>$13228.87/gm</Text>
              <Text style={styles.priceCompare}>Prev: $13428.87/gm</Text>
            </View>
          </View>

          {/* Action Buttons */}
          {/* Action Buttons */}
          <View style={styles.actionWrapper}>
            <View style={styles.actionContainer}>
              <Text style={styles.existValueSpan}>Gold Balance </Text>
              <Text style={styles.existValue}>0.0046gm</Text>

              <View style={styles.ButtonOverlay}>
                <TouchableOpacity onPress={() => console.log('Sell pressed')}>
                  <LinearGradient
                    colors={['#ef4444', '#b91c1c']}
                    style={styles.gradientButton}
                  >
                    <Text style={styles.buttonText}>Sell</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => console.log('Buy pressed')}>
                  <LinearGradient
                    colors={['#10b981', '#047857']}
                    style={styles.gradientButton}
                  >
                    <Text style={styles.buttonText}>Buy</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>

        </LinearGradient>

        {/* Festival Offers */}
        <View style={styles.container}>
          <Text style={styles.sectionTitle}>🎉 Festival Offers</Text>

          <Image
            source={{ uri: 'https://i.postimg.cc/ZKC3Lx5n/SL-041823-57230-43.jpg' }}
            style={styles.offerImage}
            resizeMode="cover"
          />
          <Image
            source={{ uri: 'https://i.postimg.cc/ZKC3Lx5n/SL-041823-57230-43.jpg' }}
            style={styles.offerImage}
            resizeMode="cover"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  heroContainer: {
    width: '100%',
    height: 380,
    paddingHorizontal: 20,
    paddingTop: 30,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    marginBottom: 70,
    // overflow: 'hidden',
  },
  headerOverlay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  firstText: {
    fontSize: 16,
    fontWeight: '400',
    color: '#c7d2fe',
  },
  headerText: {
    fontSize: 30,
    fontWeight: '800',
    color: '#fff',
  },
  goldBadge: {
    backgroundColor: 'rgba(255,215,0,0.15)',
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  goldText: {
    color: '#FFD700',
    fontWeight: '700',
    fontSize: 16,
    marginLeft: 6,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  iconGlow: {
    textShadowColor: 'rgba(255,215,0,0.6)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  cardOverlay: {
    marginTop: 40,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 4,
  },
  priceLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  priceValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1e3a8a',
  },
  priceCompare: {
    fontSize: 14,
    color: '#9ca3af',
    textDecorationLine: 'line-through',
  },
  actionWrapper: {
    position: 'absolute',
    bottom: -50,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },

  actionContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 25,
    width: '85%',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 6,
    // alignItems: 'center',
  },

  existValue: {
    fontSize: 32,
    color: '#1e3a8a',
    fontWeight: '800',
    marginBottom: 12,
    textAlign: 'left'
  },
  existValueSpan: {
    fontSize: 14,
    color: '#6b7280',
  },
  ButtonOverlay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  gradientButton: {
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 25,
    minWidth: 120,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 4,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1e3a8a',
    marginBottom: 10,
    textTransform: 'capitalize',
  },
  offerImage: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },
});
