import { StyleSheet, Text, View } from 'react-native';

import { Card, Screen, appColors } from '@/components/Screen';
import { leaderboard } from '@/data/app-data';

export default function LeaderboardScreen() {
  return (
    <Screen
      title="Leaderboards"
      subtitle="Compare XP, ranks, and game progress across your connected gaming accounts.">
      {leaderboard.map((player) => (
        <Card key={player.id}>
          <View style={styles.row}>
            <View style={styles.rankBadge}>
              <Text style={styles.rank}>{player.rank}</Text>
            </View>
            <View style={styles.playerInfo}>
              <Text style={styles.name}>{player.name}</Text>
              <Text style={styles.game}>{player.game}</Text>
            </View>
            <Text style={styles.xp}>{player.xp.toLocaleString()} XP</Text>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  rankBadge: {
    alignItems: 'center',
    backgroundColor: appColors.panelSoft,
    borderRadius: 8,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  rank: {
    color: appColors.gold,
    fontSize: 18,
    fontWeight: '900',
  },
  playerInfo: {
    flex: 1,
    gap: 2,
  },
  name: {
    color: appColors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  game: {
    color: appColors.muted,
  },
  xp: {
    color: appColors.green,
    fontWeight: '800',
  },
});
