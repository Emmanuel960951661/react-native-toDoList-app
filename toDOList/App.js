import React from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";
import TodoScreen from "./screens/todoScreen";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
  return (
    <Provider store={store}>
       <SafeAreaProvider>
        
      <TodoScreen />
       </SafeAreaProvider>
    </Provider>
  );
}
