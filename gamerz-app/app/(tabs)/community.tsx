import { StyleSheet, Text, View } from 'react-native';

import { Card, Screen, appColors } from '@/components/Screen';
import { communityPosts } from '@/data/app-data';

export default function CommunityScreen() {
  return (
    <Screen
      title="Community"
      subtitle="Find squads, share clips, discuss builds, and join game-specific groups.">
      {communityPosts.map((post) => (
        <Card key={post.id}>
          <View style={styles.post}>
            <Text style={styles.author}>{post.author}</Text>
            <Text style={styles.title}>{post.title}</Text>
            <Text style={styles.details}>{post.details}</Text>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  post: {
    gap: 6,
  },
  author: {
    color: appColors.green,
    fontWeight: '800',
  },
  title: {
    color: appColors.text,
    fontSize: 18,
    fontWeight: '800',
  },
  details: {
    color: appColors.muted,
  },
});
