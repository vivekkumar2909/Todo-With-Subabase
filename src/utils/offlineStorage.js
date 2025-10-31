import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveOfflineTodo = async (todo) => {
    const existing = JSON.parse(await AsyncStorage.getItem("offline_todos")) || [];
    existing.push(todo);
    await AsyncStorage.setItem("offline_todos", JSON.stringify(existing));
};

export const loadOfflineTodos = async (setTodos) => {
    const offline = JSON.parse(await AsyncStorage.getItem("offline_todos")) || [];
    setTodos(offline);
};
