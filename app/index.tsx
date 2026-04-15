import React, { useEffect, useState } from "react";
import { 
  View, Text, ScrollView, Pressable, 
  StyleSheet, ActivityIndicator, TextInput, TouchableOpacity, Alert 
} from "react-native";
import { useRouter } from "expo-router";
import { getPosts, postData } from "../services/api";

export default function Index() {
  const router = useRouter();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // State untuk form tambah post (Tugas)
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");

  useEffect(() => {
    getPosts()
      .then((res) => {
        if (res.status === 200) {
          setPosts(res.data);
        }
      })
      .catch((err) => console.log("Error:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleAddPost = () => {
    if (!newTitle || !newBody) {
      Alert.alert("Error", "Harap isi judul dan isi post!");
      return;
    }

    const payload = { title: newTitle, body: newBody, userId: 1 };
    
    postData(payload).then((res) => {
      if (res.status === 201) {
        Alert.alert("Berhasil", "Post Baru Berhasil Ditambahkan!");
        setPosts([res.data, ...posts]); // Tambahkan post baru ke daftar
        setShowForm(false);
        setNewTitle("");
        setNewBody("");
      }
    });
  };

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#007AFF" /></View>;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={() => setShowForm(!showForm)}>
        <Text style={styles.addButtonText}>{showForm ? "Batal" : "+ Tambah Post Baru"}</Text>
      </TouchableOpacity>

      {showForm && (
        <View style={styles.formContainer}>
          <TextInput style={styles.input} placeholder="Judul Post" value={newTitle} onChangeText={setNewTitle} />
          <TextInput style={[styles.input, { height: 60 }]} placeholder="Isi Post" multiline value={newBody} onChangeText={setNewBody} />
          <TouchableOpacity style={styles.submitButton} onPress={handleAddPost}>
            <Text style={{ color: "white", fontWeight: "bold" }}>Kirim</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView showsVerticalScrollIndicator={false}>
        {posts.map((post) => (
          <Pressable 
            key={post.id} 
            style={styles.card}
            onPress={() => router.push({
              pathname: "/postDetail",
              params: { id: post.id, userId: post.userId }
            })}
          >
            <Text style={styles.cardId}>Post Number: {post.id}</Text>
            <Text style={styles.cardTitle}>{post.title}</Text>
            <Text numberOfLines={2} style={styles.cardBody}>{post.body}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#f4f4f4" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  addButton: { backgroundColor: "#007AFF", padding: 12, borderRadius: 8, marginBottom: 15, alignItems: "center" },
  addButtonText: { color: "white", fontWeight: "bold" },
  formContainer: { backgroundColor: "white", padding: 15, borderRadius: 10, marginBottom: 20 },
  input: { borderBottomWidth: 1, borderColor: "#ddd", marginBottom: 10, padding: 5 },
  submitButton: { backgroundColor: "#28a745", padding: 10, borderRadius: 5, alignItems: "center" },
  card: { backgroundColor: "white", padding: 15, borderRadius: 10, marginBottom: 12, elevation: 2 },
  cardId: { color: "#888", fontSize: 12, fontWeight: "bold", marginBottom: 4 },
  cardTitle: { fontSize: 16, fontWeight: "bold", textTransform: "capitalize", marginBottom: 6 },
  cardBody: { color: "#555" }
});
