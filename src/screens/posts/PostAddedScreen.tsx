
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
  useWindowDimensions,
} from 'react-native';

const TAB_BAR_H = 100;
const C = { primary: '#DB043F', text: '#1E1E1E', bg: '#FFFFFF' };

export default function PostAddedScreen({ navigation }: any) {
  const { width: W, height: H } = useWindowDimensions();
  const isSmall = W <= 360;

  const maxImgH = Math.min(Math.round(H * (isSmall ? 0.33 : 0.38)), isSmall ? 220 : 300);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={s.header}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={10}>
          <Text style={{ fontSize: 16 }}>{'‹ Back'}</Text>
        </Pressable>
        <View style={{ flex: 1 }} />
        <View style={{ width: 56 }} />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: TAB_BAR_H + 24, paddingHorizontal: 16 }}
        showsVerticalScrollIndicator={false}
        scrollIndicatorInsets={{ bottom: TAB_BAR_H + 24 }}
      >
        <Text style={[s.title, { fontSize: isSmall ? 22 : 24, marginBottom: 12 }]}>
          Post is successfully{'\n'}added
        </Text>

        <View style={{ alignItems: 'center', marginTop: isSmall ? 8 : 12, marginBottom: 16 }}>
          <Image
            source={require('../../assets/lion2.png')}
            style={{ width: W - 32, height: maxImgH, resizeMode: 'contain' }}
          />
        </View>

        <Pressable
          style={s.btn}
          onPress={() => navigation.replace('PostsList')}
        >
          <Text style={s.btnText}>Save</Text>
        </Pressable>
      </ScrollView>

      <View
        pointerEvents="none"
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: TAB_BAR_H, backgroundColor: C.bg }}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: { fontWeight: '800', textAlign: 'center', color: '#1E1E1E' },
  btn: {
    height: 56,
    borderRadius: 28,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
