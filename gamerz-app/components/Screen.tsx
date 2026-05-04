import { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export function Screen({
  title,
  subtitle,
  children,
}: PropsWithChildren<{ title: string; subtitle: string }>) {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.kicker}>Gamerz Hub</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      {children}
    </ScrollView>
  );
}

export function Card({ children }: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

export const appColors = {
  bg: '#101114',
  panel: '#1b1d23',
  panelSoft: '#242732',
  text: '#f4f7fb',
  muted: '#aab1bf',
  line: '#333846',
  green: '#20c997',
  gold: '#f5b942',
  red: '#ff4655',
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: appColors.bg,
  },
  content: {
    gap: 16,
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    gap: 8,
    paddingTop: 28,
  },
  kicker: {
    color: appColors.green,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  title: {
    color: appColors.text,
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    color: appColors.muted,
    fontSize: 16,
    lineHeight: 22,
  },
  card: {
    backgroundColor: appColors.panel,
    borderColor: appColors.line,
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
  },
});
