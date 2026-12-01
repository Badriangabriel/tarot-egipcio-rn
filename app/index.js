import React from "react";
import { SafeAreaView, StatusBar } from "react-native";
import TarotSpreadScreen from "../src/screens/TarotSpreadScreen";

export default function IndexScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#110f0d" }}>
      <StatusBar barStyle="light-content" />
      <TarotSpreadScreen />
    </SafeAreaView>
  );
}