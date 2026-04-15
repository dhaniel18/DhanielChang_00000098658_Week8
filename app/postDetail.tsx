import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { getPostDetail, getUserDetail, getCommentsByPost } from "../services/api";

export default function PostDetail() {
  const { id, userId } = useLocalSearchParams<{ id: string; userId: string }>();
  
  const [post, setPost] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]); // State untuk komentar (Tugas)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id && userId) {
      // Ambil data Post, User, dan Komentar secara bersamaan
      Promise.all([
        getPostDetail(Number(id)),
        getUserDetail(Number(userId)),
        getCommentsByPost(Number(id))
      ])
      .then(([resPost, resUser, resComments]) => {
        setPost(resPost.data);
        setUser(resUser.data);
        setComments(resComments.data);
      })
      .catch((err) => console.log("Error:", err))
      .finally(() => setLoading(false));
    }
  }, [id, userId]);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#007AFF" /></View>;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      {/* Bagian Detail Post */}
      <View style={styles.postSection}>
        <Text style={styles.postIdText}>Post Number: {post?.id}</Text>
        <Text style={styles.title}>{post?.title}</Text>
        <Text style={styles.body}>{post?.body}</Text>
      </View>

      {/* Bagian Penulis */}
      <View style={styles.userSection}>
        <Text style={styles.sectionHeader}>Post Created By</Text>
        <Text>Nama: {user?.name}</Text>
        <Text>Email: {user?.email}</Text>
      </View>

      {/* Bagian Komentar (Tugas) */}
      <Text style={[styles.sectionHeader, { marginTop: 20 }]}>Comments ({comments.length})</Text>
      {comments.map((comment) => (
        <View key={comment.id} style={styles.commentCard}>
          <Text style={styles.commentName}>{comment.name}</Text>
          <Text style={styles.commentEmail}>{comment.email}</Text>
          <Text style={styles.commentBody}>{comment.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  postSection: { marginBottom: 20 },
  postIdText: { color: "#888", fontWeight: "bold" },
  title: { fontSize: 22, fontWeight: "bold", marginVertical: 10, color: "#333" },
  body: { fontSize: 16, color: "#444", lineHeight: 22 },
  userSection: { padding: 15, backgroundColor: "#f9f9f9", borderRadius: 10, borderLeftWidth: 5, borderLeftColor: "#007AFF" },
  sectionHeader: { fontSize: 18, fontWeight: "bold", marginBottom: 10, color: "#007AFF" },
  commentCard: { marginBottom: 15, borderBottomWidth: 1, borderBottomColor: "#eee", paddingBottom: 10 },
  commentName: { fontWeight: "bold", fontSize: 14 },
  commentEmail: { fontSize: 12, color: "#007AFF" },
  commentBody: { fontSize: 14, color: "#666", marginTop: 4 }
});
