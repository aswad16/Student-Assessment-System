// src/components/CardPanel.js
import React from "react";
import { View, StyleSheet } from "react-native";
import theme from "../theme";

export default function CardPanel({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.COLORS.card,
    borderRadius: 14,
    padding: 18,
    marginBottom: 12,
    shadowColor: theme.COLORS.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
});
