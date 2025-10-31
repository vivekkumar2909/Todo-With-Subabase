import React, { useEffect, useState } from "react";
import { View, TextInput, Button, FlatList, Text } from "react-native";
import { supabase } from "../services/supabaseClient";
import { useAuthContext } from "../context/AuthContext";

export default function GroupScreen({ navigation }) {
    const { user } = useAuthContext();
    const [groups, setGroups] = useState([]);
    const [name, setName] = useState("");

    useEffect(() => {
        fetchGroups();
    }, []);

    const fetchGroups = async () => {
        const { data } = await supabase.from("groups").select("*").eq("user_id", user.id);
        setGroups(data);
    };

    const addGroup = async () => {
        await supabase.from("groups").insert([{ name, user_id: user.id }]);
        setName("");
        fetchGroups();
    };

    return (
        <View style={{ flex: 1, padding: 20 }}>
            <TextInput placeholder="New group" value={name} onChangeText={setName} />
            <Button title="Add Group" onPress={addGroup} />
            <FlatList
                data={groups}
                renderItem={({ item }) => (
                    <Text onPress={() => navigation.navigate("Todos", { groupId: item.id })}>
                        {item.name}
                    </Text>
                )}
                keyExtractor={(i) => i.id}
            />
        </View>
    );
}
