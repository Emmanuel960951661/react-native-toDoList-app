import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Task({ text, completed, onToggle, onEdit, onDelete }) {
  return (
    <View style={styles.item}>
      <TouchableOpacity style={styles.itemLeft} onPress={onToggle}>
        <View style={[styles.square, completed && styles.completedSquare]} />
        <Text style={[styles.itemText, completed && styles.completedText]}>{text}</Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.editBtn} onPress={onEdit}>
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
          <Text style={styles.btnText}>Del</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  itemLeft: { flexDirection: "row", alignItems: "center", flexWrap: "wrap" },
  square: {
    width: 24,
    height: 24,
    backgroundColor: "#55BCF6",
    opacity: 0.4,
    borderRadius: 5,
    marginRight: 15,
  },
  completedSquare: { backgroundColor: "green", opacity: 0.6 },
  itemText: { maxWidth: "80%" },
  completedText: { textDecorationLine: "line-through", color: "gray" },
  actions: { flexDirection: "row" },
  editBtn: {
    backgroundColor: "#2196F3",
    padding: 6,
    borderRadius: 5,
    marginRight: 5,
  },
  deleteBtn: { backgroundColor: "#f44336", padding: 6, borderRadius: 5 },
  btnText: { color: "#fff", fontSize: 12 },
});
