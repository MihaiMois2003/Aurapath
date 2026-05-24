import { useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import MapView, { Marker, PROVIDER_GOOGLE, type Region } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';
import { Badge, Card, FadeIn, Screen, Spacer } from '@/components';
import { Colors, Radius, SeverityScale, Spacing, Typography } from '@/constants';
import { activityService, schoolService } from '@/services/db';
import type { Activity, ActivityKind, School } from '@/types';

const CLUJ_REGION: Region = {
  latitude: 46.7712,
  longitude: 23.6236,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

type Layer = 'schools' | 'activities';

const ACTIVITY_KINDS: Array<{ id: ActivityKind | 'all'; label: string }> = [
  { id: 'all', label: 'Toate' },
  { id: 'tech', label: 'Tech' },
  { id: 'sport', label: 'Sport' },
  { id: 'arts', label: 'Arte' },
  { id: 'science', label: 'Știință' },
  { id: 'language', label: 'Limbi' },
  { id: 'music', label: 'Muzică' },
  { id: 'volunteering', label: 'Voluntariat' },
];

const KIND_EMOJI: Record<ActivityKind, string> = {
  tech: '💻',
  sport: '⚽',
  arts: '🎨',
  science: '🔬',
  language: '🗣️',
  music: '🎵',
  volunteering: '🤲',
};

export function MapContent() {
  const [schools, setSchools] = useState<School[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [layer, setLayer] = useState<Layer>('schools');
  const [filter, setFilter] = useState<ActivityKind | 'all'>('all');
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  useEffect(() => {
    void schoolService.getSchools().then(setSchools);
    void activityService.getActivities().then(setActivities);
  }, []);

  const filteredActivities = useMemo(
    () =>
      filter === 'all'
        ? activities
        : activities.filter((a) => a.kind === filter),
    [activities, filter],
  );

  const provider = Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined;

  return (
    <Screen withSafeArea={false}>
      <View style={styles.mapContainer}>
        <MapView
          provider={provider}
          style={StyleSheet.absoluteFill}
          initialRegion={CLUJ_REGION}
          customMapStyle={DARK_MAP_STYLE}
          showsCompass={false}
          showsUserLocation
        >
          {layer === 'schools'
            ? schools.map((school) => (
                <Marker
                  key={school.id}
                  coordinate={{
                    latitude: school.location.latitude,
                    longitude: school.location.longitude,
                  }}
                  onPress={() => {
                    void Haptics.selectionAsync();
                    setSelectedSchool(school);
                    setSelectedActivity(null);
                  }}
                >
                  <SchoolPin severity={school.averageSeverity} />
                </Marker>
              ))
            : filteredActivities.map((activity) => (
                <Marker
                  key={activity.id}
                  coordinate={{
                    latitude: activity.location.latitude,
                    longitude: activity.location.longitude,
                  }}
                  onPress={() => {
                    void Haptics.selectionAsync();
                    setSelectedActivity(activity);
                    setSelectedSchool(null);
                  }}
                >
                  <ActivityPin kind={activity.kind} />
                </Marker>
              ))}
        </MapView>
      </View>

      <LinearGradient
        colors={[Colors.background, 'transparent']}
        style={styles.topGradient}
        pointerEvents="none"
      />

      <View style={styles.header}>
        <FadeIn duration={400}>
          <View style={styles.layerToggle}>
            <LayerButton
              active={layer === 'schools'}
              label="🏫 Școli"
              onPress={() => setLayer('schools')}
            />
            <LayerButton
              active={layer === 'activities'}
              label="✨ Activități"
              onPress={() => setLayer('activities')}
            />
          </View>
        </FadeIn>
        {layer === 'activities' ? (
          <>
            <Spacer size="sm" />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterRow}
            >
              {ACTIVITY_KINDS.map((kind) => (
                <Pressable
                  key={kind.id}
                  onPress={() => {
                    void Haptics.selectionAsync();
                    setFilter(kind.id);
                  }}
                  style={[
                    styles.filterChip,
                    filter === kind.id && styles.filterChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      filter === kind.id && styles.filterTextActive,
                    ]}
                  >
                    {kind.label}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </>
        ) : null}
      </View>

      {(selectedSchool || selectedActivity) ? (
        <View style={styles.sheet}>
          {selectedSchool ? (
            <SchoolSheet school={selectedSchool} onClose={() => setSelectedSchool(null)} />
          ) : null}
          {selectedActivity ? (
            <ActivitySheet
              activity={selectedActivity}
              onClose={() => setSelectedActivity(null)}
            />
          ) : null}
        </View>
      ) : null}
    </Screen>
  );
}

function SchoolPin({ severity }: { severity: School['averageSeverity'] }) {
  const color = severity ? SeverityScale[severity - 1] : Colors.textMuted;
  return (
    <View
      style={[
        styles.pin,
        {
          backgroundColor: color,
          shadowColor: color,
        },
      ]}
    >
      <Text style={styles.pinEmoji}>🏫</Text>
    </View>
  );
}

function ActivityPin({ kind }: { kind: ActivityKind }) {
  return (
    <View style={[styles.pin, { backgroundColor: Colors.primary, shadowColor: Colors.primary }]}>
      <Text style={styles.pinEmoji}>{KIND_EMOJI[kind] ?? '✨'}</Text>
    </View>
  );
}

interface LayerButtonProps {
  active: boolean;
  label: string;
  onPress: () => void;
}

function LayerButton({ active, label, onPress }: LayerButtonProps) {
  return (
    <Pressable
      onPress={() => {
        void Haptics.selectionAsync();
        onPress();
      }}
      style={[styles.layerBtn, active && styles.layerBtnActive]}
    >
      <Text style={[styles.layerText, active && styles.layerTextActive]}>
        {label}
      </Text>
    </Pressable>
  );
}

function SchoolSheet({
  school,
  onClose,
}: {
  school: School;
  onClose: () => void;
}) {
  const severity = school.averageSeverity ?? 0;
  const tone =
    severity <= 1
      ? 'success'
      : severity <= 3
      ? 'warning'
      : 'danger';
  return (
    <Card variant="solid" padding="lg" radius="xl" elevated>
      <View style={styles.sheetHeader}>
        <View style={{ flex: 1 }}>
          <Text style={styles.sheetTitle}>{school.name}</Text>
          <Text style={styles.sheetAddress}>{school.location.address}</Text>
        </View>
        <CloseButton onPress={onClose} />
      </View>
      <Spacer size="sm" />
      <View style={styles.sheetBadges}>
        <Badge label={school.level.toUpperCase()} tone="neutral" />
        <Badge
          tone={tone}
          label={
            severity > 0
              ? `Severitate ${severity}/5`
              : 'Fără rapoarte'
          }
        />
        <Badge label={`${school.reportCount} rapoarte`} tone="neutral" />
      </View>
      {school.specializations.length > 0 ? (
        <>
          <Spacer size="md" />
          <Text style={styles.sheetSectionLabel}>Specializări</Text>
          <Text style={styles.sheetBody}>
            {school.specializations.join(' • ')}
          </Text>
        </>
      ) : null}
    </Card>
  );
}

function ActivitySheet({
  activity,
  onClose,
}: {
  activity: Activity;
  onClose: () => void;
}) {
  return (
    <Card variant="solid" padding="lg" radius="xl" elevated>
      <View style={styles.sheetHeader}>
        <Text style={styles.sheetEmoji}>{KIND_EMOJI[activity.kind]}</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.sheetTitle}>{activity.name}</Text>
          <Text style={styles.sheetAddress}>{activity.organization}</Text>
        </View>
        <CloseButton onPress={onClose} />
      </View>
      <Spacer size="sm" />
      <View style={styles.sheetBadges}>
        <Badge
          label={`${activity.ageRange[0]}–${activity.ageRange[1]} ani`}
          tone="neutral"
        />
        <Badge
          label={
            activity.priceRon === 0 || activity.priceRon === undefined
              ? 'Gratuit'
              : `${activity.priceRon} RON/lună`
          }
          tone={activity.priceRon === 0 ? 'success' : 'primary'}
        />
      </View>
      <Spacer size="sm" />
      <Text style={styles.sheetBody}>{activity.schedule}</Text>
      <Text style={[styles.sheetBody, { color: Colors.textMuted }]}>
        {activity.location.address}
      </Text>
    </Card>
  );
}

function CloseButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.closeButton}>
      <Text style={styles.closeText}>×</Text>
    </Pressable>
  );
}

const DARK_MAP_STYLE = [
  { elementType: 'geometry', stylers: [{ color: '#0E0E18' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#A0A0B0' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0A0A0F' }] },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#1C1C27' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#13131A' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels',
    stylers: [{ visibility: 'off' }],
  },
];

const styles = StyleSheet.create({
  mapContainer: { ...StyleSheet.absoluteFillObject },
  topGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 220,
  },
  header: {
    position: 'absolute',
    top: 60,
    left: Spacing.lg,
    right: Spacing.lg,
  },
  layerToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 4,
  },
  layerBtn: {
    flex: 1,
    paddingVertical: Spacing.sm + 2,
    alignItems: 'center',
    borderRadius: Radius.pill,
  },
  layerBtnActive: {
    backgroundColor: Colors.primary,
  },
  layerText: {
    ...Typography.bodyEmphasis,
    color: Colors.textSecondary,
  },
  layerTextActive: { color: Colors.textPrimary },
  filterRow: { gap: Spacing.sm, paddingRight: Spacing.lg },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primaryLight,
  },
  filterText: { ...Typography.caption, color: Colors.textSecondary },
  filterTextActive: { color: Colors.textPrimary },
  pin: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 6,
  },
  pinEmoji: { fontSize: 18 },
  sheet: {
    position: 'absolute',
    left: Spacing.lg,
    right: Spacing.lg,
    bottom: 110,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
  },
  sheetEmoji: { fontSize: 36 },
  sheetTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  sheetAddress: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  sheetBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
  },
  sheetSectionLabel: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  sheetBody: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    ...Typography.h2,
    color: Colors.textPrimary,
    lineHeight: 26,
  },
});
