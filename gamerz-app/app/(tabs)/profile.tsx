import { StyleSheet, Text, View } from 'react-native';

import { Card, Screen, appColors } from '@/components/Screen';
import { rewards } from '@/data/app-data';

export default function ProfileScreen() {
  return (
    <Screen
      title="ShadowAce"
      subtitle="Level 18 gamer profile with XP, connected platforms, milestones, and rewards.">
      <Card>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>SA</Text>
          </View>
          <View style={styles.profileCopy}>
            <Text style={styles.name}>ShadowAce</Text>
            <Text style={styles.muted}>12,450 XP • Platinum tier</Text>
          </View>
        </View>
      </Card>

      <Text style={styles.sectionTitle}>Milestones</Text>
      {rewards.map((reward) => (
        <Card key={reward.id}>
          <View style={styles.rewardHeader}>
            <Text style={styles.rewardLabel}>{reward.label}</Text>
            <Text style={styles.rewardPrize}>{reward.reward}</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${reward.progress}%` }]} />
          </View>
        </Card>
      ))}

      <Text style={styles.sectionTitle}>Linked platforms</Text>
      <Card>
        <Text style={styles.platforms}>Discord • Steam • YouTube</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: appColors.green,
    borderRadius: 8,
    height: 58,
    justifyContent: 'center',
    width: 58,
  },
  avatarText: {
    color: '#062018',
    fontSize: 20,
    fontWeight: '900',
  },
  profileCopy: {
    flex: 1,
    gap: 4,
  },
  name: {
    color: appColors.text,
    fontSize: 20,
    fontWeight: '900',
  },
  muted: {
    color: appColors.muted,
  },
  sectionTitle: {
    color: appColors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  rewardHeader: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  rewardLabel: {
    color: appColors.text,
    fontWeight: '800',
  },
  rewardPrize: {
    color: appColors.gold,
    fontWeight: '800',
  },
  progressTrack: {
    backgroundColor: appColors.panelSoft,
    borderRadius: 8,
    height: 10,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: appColors.green,
    height: '100%',
  },
  platforms: {
    color: appColors.text,
    fontSize: 16,
    fontWeight: '700',
  },
});
