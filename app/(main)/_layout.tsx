import { Tabs } from 'expo-router';
import { TabBar } from '@/components/layout';
import { Colors } from '@/constants';

export default function MainLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: Colors.background },
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Acasă' }} />
      <Tabs.Screen name="compass" options={{ title: 'Compass' }} />
      <Tabs.Screen name="map" options={{ title: 'Hartă' }} />
      <Tabs.Screen name="report" options={{ title: 'Report' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profil' }} />
    </Tabs>
  );
}
