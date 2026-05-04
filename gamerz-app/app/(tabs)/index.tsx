import { StyleSheet, Text, View } from 'react-native';

import { Card, Screen, appColors } from '@/components/Screen';
import { gameUpdates } from '@/data/app-data';

export default function HomeScreen() {
  return (
    <Screen
      title="Game updates"
      subtitle="Track news, patch notes, live events, and reward drops from the games you follow.">
      <View style={styles.statsRow}>
        <Card>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Followed games</Text>
        </Card>
        <Card>
          <Text style={styles.statValue}>4</Text>
          <Text style={styles.statLabel}>Live events</Text>
        </Card>
      </View>

      <Text style={styles.sectionTitle}>Latest for you</Text>
      {gameUpdates.map((update) => (
        <Card key={update.id}>
          <View style={styles.updateHeader}>
            <View style={[styles.accent, { backgroundColor: update.accent }]} />
            <View style={styles.updateCopy}>
              <Text style={styles.game}>{update.game}</Text>
              <Text style={styles.title}>{update.title}</Text>
              <Text style={styles.meta}>{update.meta}</Text>
            </View>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statValue: {
    color: appColors.text,
    fontSize: 28,
    fontWeight: '800',
  },
  statLabel: {
    color: appColors.muted,
    marginTop: 4,
  },
  sectionTitle: {
    color: appColors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  updateHeader: {
    flexDirection: 'row',
    gap: 12,
  },
  accent: {
    borderRadius: 4,
    width: 5,
  },
  updateCopy: {
    flex: 1,
    gap: 4,
  },
  game: {
    color: appColors.green,
    fontWeight: '800',
  },
  title: {
    color: appColors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  meta: {
    color: appColors.muted,
  },
});
