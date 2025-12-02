// src/components/AppHeader.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import theme from "../theme";

export default function AppHeader({ title, onMenu, right }) {
  return (
    <View style={[styles.header]}>
      <TouchableOpacity onPress={onMenu} style={styles.left}>
        <Ionicons name="menu" size={24} color={theme.COLORS.muted} />
      </TouchableOpacity>

      <Text numberOfLines={1} style={styles.title}>
        {title || "Student Assessment System"}
      </Text>

      <View style={styles.right}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: theme.SIZES.headerHeight,
    backgroundColor: theme.COLORS.bg,
    paddingHorizontal: theme.SIZES.padding,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: theme.COLORS.subtleBorder,
  },
  left: { width: 44 },
  title: { flex: 1, fontSize: 18, fontWeight: "800", color: "#0b1a3a" },
  right: { width: 44, alignItems: "flex-end" },
});
