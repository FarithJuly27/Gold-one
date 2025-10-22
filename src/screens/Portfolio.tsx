import React, { useCallback, useState } from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView, RefreshControl } from "react-native";
import { PieChart } from "react-native-chart-kit";
import LinearGradient from "react-native-linear-gradient";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

const screenWidth = Dimensions.get("window").width;

const Portfolio: React.FC = () => {
  // Dummy Data
  const investedGoldGrams = 25.6;
  const investedAmount = 185000; // ₹
  const currentGoldValue = 193400; // ₹
  const profit = currentGoldValue - investedAmount;

  const pieData = [
    {
      name: "Invested Amount",
      value: investedAmount,
      color: "#1e3a8a",
      legendFontColor: "#333",
      legendFontSize: 14,
    },
    {
      name: "Profit",
      value: profit,
      color: "#10b981",
      legendFontColor: "#333",
      legendFontSize: 14,
    },
  ];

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
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
      refreshControl=
      {
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={["#1e3a8a"]}
          tintColor="#1e3a8a"
        />
      }
    >
      {/* Header */}
      <LinearGradient colors={["#1e3a8a", "#312e81"]} style={styles.header}>
        <MaterialCommunityIcons
          name="gold"
          size={34}
          color="#FFD700"
          style={styles.iconGlow}
        />
        <Text style={styles.headerTitle}>Your Gold Portfolio</Text>
      </LinearGradient>

      {/* Summary Cards */}
      <View style={styles.cardsContainer}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Invested Gold</Text>
          <Text style={styles.cardValue}>{investedGoldGrams} gm</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Invested Amount</Text>
          <Text style={styles.cardValue}>
            ₹{investedAmount.toLocaleString("en-IN")}
          </Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Current Value</Text>
          <Text style={styles.cardValue}>
            ₹{currentGoldValue.toLocaleString("en-IN")}
          </Text>
        </View>
      </View>

      {/* Pie Chart */}
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Investment Overview</Text>
        <PieChart
          data={pieData}
          width={screenWidth - 40}
          height={220}
          chartConfig={{
            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          }}
          accessor={"value"}
          backgroundColor={"transparent"}
          paddingLeft={"15"}
          absolute
        />
      </View>

      {/* Profit Summary */}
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
    </ScrollView>
  );
};

export default Portfolio;

const styles = StyleSheet.create({
  scrollContainer: {
    paddingBottom: 30,
    backgroundColor: "#f9fafb",
  },
  header: {
    paddingVertical: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    marginBottom: 25,
    elevation: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#fff",
  },
  iconGlow: {
    textShadowColor: "rgba(255,215,0,0.7)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 30,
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
    fontSize: 14,
    color: "#6b7280",
  },
  cardValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1e3a8a",
    marginTop: 5,
  },
  chartContainer: {
    alignItems: "center",
    marginBottom: 25,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1e3a8a",
    marginBottom: 10,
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
    fontSize: 18,
    fontWeight: "500",
  },
  profitValue: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
    marginTop: 5,
  },
});
