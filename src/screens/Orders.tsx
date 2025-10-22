import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  ListRenderItem,
  RefreshControl,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { useSelector } from "react-redux";

interface Order {
  id: string;
  date: string;
  grams: number;
  amount: number;
  status: "Completed" | "Pending";
}

const FavoritesScreen: React.FC = () => {

  const state = useSelector((state: any) => state.orders?.orders_list)

  const totalOrders = 8;
  const totalGoldBought = 12.5; // grams
  const totalSpent = 765000; // INR

  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = useCallback(() => {
    setRefreshing(true);

    // Simulate an API call or data reload
    setTimeout(() => {
      console.log("Profile data refreshed!");
      setRefreshing(false);
    }, 1500);
  }, []);




  const orders: Order[] = [
    {
      id: "1",
      date: "Oct 10, 2025",
      grams: 2.4,
      amount: 145000,
      status: "Completed",
    },
    {
      id: "2",
      date: "Sep 25, 2025",
      grams: 1.8,
      amount: 109000,
      status: "Completed",
    },
    {
      id: "3",
      date: "Sep 10, 2025",
      grams: 3.2,
      amount: 195000,
      status: "Completed",
    },
    {
      id: "4",
      date: "Aug 28, 2025",
      grams: 1.5,
      amount: 92000,
      status: "Pending",
    },
  ];

  const renderOrder: ListRenderItem<Order> = ({ item }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderDate}>{item.date}</Text>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor:
                item.status === "Completed"
                  ? "rgba(16,185,129,0.2)"
                  : "rgba(234,179,8,0.2)",
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              {
                color:
                  item.status === "Completed" ? "#10b981" : "#eab308",
              },
            ]}
          >
            {item.status}
          </Text>
        </View>
      </View>

      <View style={styles.orderBody}>
        <View style={styles.orderRow}>
          <MaterialCommunityIcons name="gold" size={20} color="#FFD700" />
          <Text style={styles.orderLabel}>Gold Bought:</Text>
          <Text style={styles.orderValue}>{item.grams} gm</Text>
        </View>
        <View style={styles.orderRow}>
          <MaterialCommunityIcons
            name="currency-inr"
            size={20}
            color="#1e3a8a"
          />
          <Text style={styles.orderLabel}>Amount Paid:</Text>
          <Text style={styles.orderValue}>
            ₹{item.amount.toLocaleString("en-IN")}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 30 }}
      refreshControl=
      {<RefreshControl
        refreshing={refreshing}
        onRefresh={onRefresh}
        colors={["#1e3a8a"]}
        tintColor="#1e3a8a"
      />
      }
    >
      {/* Header */}
      <LinearGradient colors={["#1e3a8a", "#312e81"]} style={styles.header}>
        <Text style={styles.headerTitle}>Your Gold Orders</Text>
        <Text style={styles.headerSubtitle}>
          Track your gold purchase history
        </Text>
      </LinearGradient>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Orders</Text>
          <Text style={styles.summaryValue}>{totalOrders}</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Gold Bought</Text>
          <Text style={styles.summaryValue}>{totalGoldBought} gm</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Spent</Text>
          <Text style={styles.summaryValue}>
            ₹{totalSpent.toLocaleString("en-IN")}
          </Text>
        </View>
      </View>

      {/* Orders List */}
      <Text style={styles.sectionTitle}>Recent Orders</Text>
      <FlatList
        data={state}
        renderItem={renderOrder}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
      />
    </ScrollView>
  );
};

export default FavoritesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  header: {
    paddingVertical: 25,
    alignItems: "center",
    justifyContent: "center",
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    marginBottom: 25,
    elevation: 6,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#fff",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#c7d2fe",
    marginTop: 4,
  },
  summaryContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginHorizontal: 15,
    marginBottom: 25,
  },
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 10,
    alignItems: "center",
    width: "30%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  summaryLabel: {
    fontSize: 13,
    color: "#6b7280",
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1e3a8a",
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1e3a8a",
    marginHorizontal: 20,
    marginBottom: 10,
  },
  orderCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  orderDate: {
    fontSize: 14,
    color: "#6b7280",
  },
  statusBadge: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  statusText: {
    fontSize: 13,
    fontWeight: "600",
  },
  orderBody: {
    marginTop: 5,
  },
  orderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  orderLabel: {
    fontSize: 15,
    color: "#374151",
    marginLeft: 6,
  },
  orderValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1e3a8a",
    marginLeft: "auto",
  },
});
