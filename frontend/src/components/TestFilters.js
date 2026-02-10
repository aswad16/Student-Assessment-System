// src/components/TestFilters.js
import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function TestFilters({ selected = "all", onChange }) {
  const opts = [
    { key: "all", label: "All" },
    { key: "published", label: "Published" },
    { key: "draft", label: "Draft" }
  ];

  return (
    <View style={styles.wrap}>
      {opts.map(o => (
        <TouchableOpacity
          key={o.key}
          onPress={() => onChange && onChange(o.key)}
          style={[styles.btn, selected === o.key && styles.btnActive]}
        >
          <Text style={[styles.text, selected === o.key && styles.textActive]}>{o.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginLeft: 12, flexDirection: "row" },
  btn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginLeft: 6,
    elevation: 2
  },
  btnActive: { backgroundColor: "#6A4DFF" },
  text: { fontWeight: "700", color: "#1d3557" },
  textActive: { color: "#fff" }
});
