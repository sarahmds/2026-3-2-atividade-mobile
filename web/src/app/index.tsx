import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';

const GITHUB_URL = 'https://github.com/sarahmds';
const palette = Colors.light;

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const isWideScreen = width >= 720;

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.topBar}>
            <View style={styles.brand}>
              <View style={styles.brandMark}>
                <Text style={styles.brandMarkText}>IF</Text>
              </View>
              <View>
                <Text style={styles.brandName}>INFOWEB</Text>
                <Text style={styles.brandDetail}>DIATINF · IFRN</Text>
              </View>
            </View>
            <Text style={styles.location}>NATAL, RN</Text>
          </View>

          <View style={[styles.hero, isWideScreen && styles.heroWide]}>
            <View style={styles.identityPanel}>
              <View style={styles.panelTopLine}>
                <Text style={styles.panelLabel}>PORTFÓLIO DE ESTUDANTE</Text>
                <Text style={styles.panelNumber}>2026</Text>
              </View>
              <View style={styles.initialsWrap}>
                <Text style={styles.initials}>SM</Text>
                <View style={styles.initialsAccent} />
              </View>
              <View style={styles.panelBottomLine}>
                <Text style={styles.panelCaption}>TECNOLOGIA COM PROPÓSITO</Text>
                <Text style={styles.panelArrow}>↗</Text>
              </View>
            </View>

            <View style={styles.introduction}>
              <Text style={styles.eyebrow}>OI, EU SOU</Text>
              <Text style={styles.name}>Sarah{'\n'}Medeiros</Text>
              <Text style={styles.surname}>dos Santos</Text>
              <Text style={styles.summary}>
                Estudante de Infoweb, explorando ideias e construindo experiências para a web e o mobile.
              </Text>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel="Abrir perfil de Sarah no GitHub"
                onPress={() => void Linking.openURL(GITHUB_URL)}
                style={({ pressed }) => [styles.githubButton, pressed && styles.githubButtonPressed]}>
                <Text style={styles.githubButtonText}>MEU GITHUB</Text>
                <Text style={styles.githubArrow}>↗</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.rule} />

          <View style={[styles.about, isWideScreen && styles.aboutWide]}>
            <View style={styles.aboutHeading}>
              <Text style={styles.sectionNumber}>01</Text>
              <Text style={styles.sectionTitle}>Um pouco sobre mim</Text>
            </View>
            <View style={styles.aboutContent}>
              <Text style={styles.aboutText}>
                Faço parte do curso técnico em Informática para Internet do IFRN, na área de atuação da DIATINF.
                Este aplicativo é meu primeiro passo com React Native e Expo.
              </Text>
              <View style={styles.facts}>
                <View style={styles.fact}>
                  <Text style={styles.factLabel}>CURSO</Text>
                  <Text style={styles.factValue}>Infoweb</Text>
                </View>
                <View style={styles.fact}>
                  <Text style={styles.factLabel}>APRENDENDO</Text>
                  <Text style={styles.factValue}>React Native + Expo</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>SARAH MEDEIROS DOS SANTOS</Text>
            <Text style={styles.footerText}>FEITO COM EXPO</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    width: '100%',
    maxWidth: 1040,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 34,
  },
  topBar: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: palette.backgroundElement,
    paddingBottom: 14,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandMark: {
    width: 34,
    height: 34,
    backgroundColor: palette.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkText: {
    color: palette.background,
    fontSize: 13,
    fontWeight: '900',
  },
  brandName: {
    color: palette.text,
    fontSize: 12,
    fontWeight: '800',
  },
  brandDetail: {
    color: palette.textSecondary,
    fontSize: 10,
    marginTop: 2,
  },
  location: {
    color: palette.textSecondary,
    fontSize: 10,
    fontWeight: '700',
  },
  hero: {
    paddingTop: 34,
    paddingBottom: 38,
    gap: 32,
  },
  heroWide: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 48,
    paddingTop: 52,
    paddingBottom: 50,
  },
  identityPanel: {
    minHeight: 255,
    flex: 1,
    backgroundColor: palette.brandNavy,
    padding: 20,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  panelTopLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  panelLabel: {
    color: palette.background,
    fontSize: 9,
    fontWeight: '700',
  },
  panelNumber: {
    color: palette.brandYellow,
    fontSize: 10,
    fontWeight: '800',
  },
  initialsWrap: {
    alignSelf: 'center',
    position: 'relative',
  },
  initials: {
    color: palette.brandYellow,
    fontFamily: 'Georgia',
    fontSize: 108,
    lineHeight: 116,
  },
  initialsAccent: {
    width: 17,
    height: 17,
    backgroundColor: palette.accent,
    position: 'absolute',
    right: 4,
    top: 12,
  },
  panelBottomLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  panelCaption: {
    color: palette.background,
    fontSize: 9,
    fontWeight: '700',
  },
  panelArrow: {
    color: palette.brandYellow,
    fontSize: 20,
  },
  introduction: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  eyebrow: {
    color: palette.accent,
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 10,
  },
  name: {
    color: palette.text,
    fontFamily: 'Georgia',
    fontSize: 48,
    lineHeight: 51,
  },
  surname: {
    color: palette.text,
    fontFamily: 'Georgia',
    fontSize: 25,
    lineHeight: 30,
  },
  summary: {
    color: palette.textSecondary,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 18,
    maxWidth: 380,
  },
  githubButton: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
    backgroundColor: palette.brandYellow,
    paddingHorizontal: 16,
    marginTop: 22,
  },
  githubButtonPressed: {
    opacity: 0.75,
  },
  githubButtonText: {
    color: palette.text,
    fontSize: 11,
    fontWeight: '900',
  },
  githubArrow: {
    color: palette.text,
    fontSize: 18,
  },
  rule: {
    height: 1,
    backgroundColor: palette.backgroundElement,
  },
  about: {
    paddingTop: 26,
    paddingBottom: 30,
    gap: 18,
  },
  aboutWide: {
    flexDirection: 'row',
    gap: 48,
    paddingTop: 30,
    paddingBottom: 34,
  },
  aboutHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sectionNumber: {
    color: palette.accent,
    fontSize: 11,
    fontWeight: '900',
  },
  sectionTitle: {
    color: palette.text,
    fontFamily: 'Georgia',
    fontSize: 22,
  },
  aboutContent: {
    flex: 1,
  },
  aboutText: {
    color: palette.textSecondary,
    fontSize: 14,
    lineHeight: 22,
    maxWidth: 650,
  },
  facts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 28,
    marginTop: 22,
  },
  fact: {
    minWidth: 130,
    gap: 5,
  },
  factLabel: {
    color: palette.textSecondary,
    fontSize: 9,
    fontWeight: '800',
  },
  factValue: {
    color: palette.text,
    fontSize: 14,
    fontWeight: '700',
  },
  footer: {
    minHeight: 42,
    borderTopWidth: 1,
    borderTopColor: palette.backgroundElement,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  footerText: {
    color: palette.textSecondary,
    fontSize: 9,
    fontWeight: '700',
  },
});