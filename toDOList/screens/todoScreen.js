import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  FlatList,
  Keyboard,
  Animated,
  Platform,
} from "react-native";
import Task from "../components/Task";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, deleteTodo, editTodo, toggleTodo } from "../slice/todoSlice";
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

export default function TodoScreen() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [task, setTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const insets = useSafeAreaInsets();

  const [keyboardHeight] = useState(new Animated.Value(0));

  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", (e) => {
      Animated.timing(keyboardHeight, {
        toValue: e.endCoordinates.height,
        duration: 250,
        useNativeDriver: false,
      }).start();
    });
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      Animated.timing(keyboardHeight, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }).start();
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  const handleAddOrEdit = () => {
    if (!task.trim()) return;
    if (editingId) {
      dispatch(editTodo({ id: editingId, newText: task }));
      setEditingId(null);
    } else {
      dispatch(addTodo(task));
    }
    setTask("");
    Keyboard.dismiss();
  };

  return (
    <SafeAreaProvider>
    <SafeAreaView style={{ flex: 1, backgroundColor: "#abaca0ff" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", margin: 10 }}>
        Today's Tasks
      </Text>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 10, paddingBottom: 120 }}
        renderItem={({ item }) => (
          <Task
            text={item.text}
            completed={item.completed}
            onToggle={() => dispatch(toggleTodo(item.id))}
            onDelete={() => dispatch(deleteTodo(item.id))}
            onEdit={() => {
              setTask(item.text);
              setEditingId(item.id);
            }}
          />
        )}
      />


      <Animated.View
        style={[
          styles.writeTaskWrapper,
          { paddingBottom: insets.bottom || 12, bottom: keyboardHeight },
        ]}
      >
        <TextInput
          style={styles.input}
          placeholder="Add your Task here"
          value={task}
          onChangeText={setTask}
          multiline
        />
        <TouchableOpacity onPress={handleAddOrEdit}>
          <View style={styles.addWrapper}>
            <Text style={styles.addText}>{editingId ? "✓" : "+"}</Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  writeTaskWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#abaca0ff",
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 15,
    backgroundColor: "#FFF",
    borderRadius: 60,
    borderWidth: 1,
    borderColor: "#C0c0c0",
    marginRight: 10,
  },
  addWrapper: {
    width: 60,
    height: 60,
    backgroundColor: "#FFF",
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#C0C0C0",
  },
  addText: { fontSize: 20, fontWeight: "bold" },
});
