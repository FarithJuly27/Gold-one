import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Ionicons from "react-native-vector-icons/Ionicons";

const ProfileScreen: React.FC = () => {
  // Dummy user data
  const user = {
    name: "Mohamed Sheik Farith",
    email: "Sfarith531@gmail.com",
    membership: "Gold Member",
    avatar:
      "https://i.postimg.cc/d1jkRhLq/pexels-andrea-piacquadio-3777945.jpg",
    totalGold: 25.6,
    investedAmount: 185000,
    currentValue: 193400,
  };

  const profit = user.currentValue - user.investedAmount;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={["#1e3a8a", "#312e81"]}
        style={styles.headerContainer}
      >
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
        <View style={styles.badge}>
          <MaterialCommunityIcons name="crown" color="#FFD700" size={16} />
          <Text style={styles.badgeText}>{user.membership}</Text>
        </View>
      </LinearGradient>

      {/* Summary Cards */}
      <View style={styles.cardsContainer}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Total Gold</Text>
          <Text style={styles.cardValue}>{user.totalGold} gm</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Invested</Text>
          <Text style={styles.cardValue}>
            ₹{user.investedAmount.toLocaleString("en-IN")}
          </Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Current Value</Text>
          <Text style={styles.cardValue}>
            ₹{user.currentValue.toLocaleString("en-IN")}
          </Text>
        </View>
      </View>

      {/* Profit Card */}
      <LinearGradient
        colors={profit > 0 ? ["#10b981", "#047857"] : ["#ef4444", "#b91c1c"]}
        style={styles.profitCard}
      >
        <Text style={styles.profitLabel}>
          {profit > 0 ? "Total Profit" : "Total Loss"}
        </Text>
        <Text style={styles.profitValue}>
          {profit > 0 ? "+" : "-"}₹{Math.abs(profit).toLocaleString("en-IN")}
        </Text>
      </LinearGradient>

      {/* Options List */}
      <View style={styles.optionsContainer}>
        <TouchableOpacity style={styles.optionItem}>
          <Ionicons name="person-circle-outline" size={22} color="#1e3a8a" />
          <Text style={styles.optionText}>Edit Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem}>
          <MaterialCommunityIcons name="history" size={22} color="#1e3a8a" />
          <Text style={styles.optionText}>Transaction History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem}>
          <MaterialCommunityIcons name="lock-outline" size={22} color="#1e3a8a" />
          <Text style={styles.optionText}>Change Password</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem}>
          <Ionicons name="log-out-outline" size={22} color="#ef4444" />
          <Text style={[styles.optionText, { color: "#ef4444" }]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  headerContainer: {
    alignItems: "center",
    paddingVertical: 30,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    elevation: 8,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: "#FFD700",
    marginBottom: 10,
  },
  userName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
  },
  userEmail: {
    fontSize: 14,
    color: "#c7d2fe",
    marginBottom: 6,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,215,0,0.15)",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    color: "#FFD700",
    fontWeight: "700",
    marginLeft: 5,
    fontSize: 14,
  },
  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 25,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 15,
    alignItems: "center",
    width: "30%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  cardLabel: {
    fontSize: 13,
    color: "#6b7280",
  },
  cardValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1e3a8a",
    marginTop: 5,
  },
  profitCard: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    elevation: 5,
  },
  profitLabel: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  profitValue: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "800",
    marginTop: 5,
  },
  optionsContainer: {
    marginTop: 30,
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 16,
    paddingVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 2,
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomColor: "#e5e7eb",
    borderBottomWidth: 1,
  },
  optionText: {
    marginLeft: 12,
    fontSize: 16,
    color: "#1e3a8a",
    fontWeight: "600",
  },
});
