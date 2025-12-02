// src/components/AccentButton.js
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import theme from "../theme";

export default function AccentButton({ title, onPress, variant = "primary", style, icon }) {
  const bg = variant === "primary" ? theme.COLORS.primary : theme.COLORS.accent;
  return (
    <TouchableOpacity onPress={onPress} style={[styles.btn, { backgroundColor: bg }, style]}>
      {icon ? icon : null}
      <Text style={styles.txt}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 18,
    shadowColor: "#0b1a3a22",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 3,
  },
  txt: { color: "#fff", fontWeight: "800", fontSize: 16 },
});
