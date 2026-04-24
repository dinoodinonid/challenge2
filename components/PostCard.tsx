import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type Post = {
  id: number;
  title: string;
  body: string;
};

type Props = {
  post: Post;
  onPress: (post: Post) => void;
};

export default function PostCard({ post, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(post)}>
      <Text style={styles.title}>{post.title}</Text>
      <Text numberOfLines={2} style={styles.body}>
        {post.body}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    color: '#555',
  },
});