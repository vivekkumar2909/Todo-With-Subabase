import React, { useEffect, useState } from "react";
import { View, TextInput, Button, FlatList, Text, TouchableOpacity } from "react-native";
import { supabase } from "../services/supabaseClient";
import { useAuthContext } from "../context/AuthContext";
import { saveOfflineTodo, loadOfflineTodos } from "../utils/offlineStorage";
import useNetworkStatus from "../hooks/useNetworkStatus";

export default function TodoScreen({ route }) {
    const { groupId } = route.params;
    const { user } = useAuthContext();
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const isOnline = useNetworkStatus();

    useEffect(() => {
        if (isOnline) fetchTodos();
        else loadOfflineTodos(setTodos);
    }, [isOnline]);

    const fetchTodos = async () => {
        const { data } = await supabase
            .from("todos")
            .select("*")
            .eq("user_id", user.id)
            .eq("group_id", groupId)
            .order("is_completed", { ascending: true })
            .order("created_at", { ascending: false });
        setTodos(data);
    };

    const addTodo = async () => {
        const newTodo = {
            title,
            user_id: user.id,
            group_id: groupId,
            is_completed: false,
            created_at: new Date(),
        };

        setTodos((prev) => [newTodo, ...prev]);
        setTitle("");

        if (isOnline) await supabase.from("todos").insert([newTodo]);
        else saveOfflineTodo(newTodo);
    };

    const toggleComplete = async (todo) => {
        const updated = { ...todo, is_completed: !todo.is_completed };
        setTodos((prev) => prev.map((t) => (t.id === todo.id ? updated : t)));
        if (isOnline)
            await supabase.from("todos").update({ is_completed: updated.is_completed }).eq("id", todo.id);
        else saveOfflineTodo(updated);
    };

    return (
        <View style={{ flex: 1, padding: 20 }}>
            {!isOnline && <Text style={{ color: "red" }}>Offline Mode</Text>}
            <TextInput placeholder="Add todo..." value={title} onChangeText={setTitle} />
            <Button title="Add" onPress={addTodo} />
            <FlatList
                data={todos}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => toggleComplete(item)}>
                        <Text style={{ textDecorationLine: item.is_completed ? "line-through" : "none" }}>
                            {item.title}
                        </Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}
