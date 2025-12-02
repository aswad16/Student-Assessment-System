// src/components/Card.js
import React from "react";
import { View, StyleSheet } from "react-native";
import theme from "../theme";

export default function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.COLORS.card,
    borderRadius: theme.SIZES.radius,
    padding: theme.SIZES.cardPadding,
    shadowColor: theme.COLORS.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
    marginVertical: 8,
  },
});
