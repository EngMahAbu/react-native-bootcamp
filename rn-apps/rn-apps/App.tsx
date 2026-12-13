import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={[
          styles.container,
          { paddingHorizontal: 16, paddingTop: 16, alignItems: "stretch" },
        ]}
      >
        <View style={[styles.buttonDefault, { borderRadius: 20 }]}>
          <Text style={styles.title}>Available Hotels</Text>
        </View>

        {/* my solution */}
        <View style={{ height: 50 }}></View>
        <View
          style={{
            flexDirection: "row",
            padding: 16,
            alignItems: "center",
          }}
        >
          <Image
            source={require("./assets/product_image.png")}
            style={{
              width: 80,
              height: 80,
              borderRadius: 20,
              marginRight: 10,
            }}
          ></Image>
          <View style={{ flex: 1 }}>
            <Text style={styles.productTitle} numberOfLines={2}>
              How TypeScript React Native makes better
            </Text>
            <Text style={styles.productAuthor}>by Sara · 5 min read</Text>
          </View>
          <Ionicons name="heart-outline" size={20} />
        </View>

        {/* devider */}
        <View style={{ height: 50 }}></View>

        {/* bootcamp solution */}
        <View
          style={{ flexDirection: "row", padding: 16, alignItems: "center" }}
        >
          <Image
            source={{ uri: "https://picsum.photos/seed/a1/160" }}
            style={{ width: 80, height: 80, borderRadius: 8 }}
          />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: "600" }} numberOfLines={2}>
              How TypeScript makes React Native better
            </Text>
            <Text style={{ color: "#777", marginTop: 4 }}>
              by Sara · 5 min read
            </Text>
          </View>
          <Ionicons name="heart-outline" size={22} color="#999" />
        </View>

        <Text style={{ flex: 1, textAlignVertical: "bottom" }}>
          Hello, Hijazy
        </Text>
        <StatusBar style="auto" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#d73030",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  productTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
  },
  productAuthor: {
    fontSize: 16,
    color: "#333536",
  },
  buttonDefault: {
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: "#1e7096",
    padding: 20,
    borderRadius: 20,
  },
});
