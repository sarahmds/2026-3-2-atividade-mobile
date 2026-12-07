import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Fonts } from '@/constants/theme';

const GITHUB_URL = 'https://github.com/sarahmds';
const palette = Colors.light;
const fontFamily = Platform.select({ web: Fonts.sans });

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
    maxWidth: 960,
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
    borderRadius: 10,
  },
  brandMarkText: {
    color: palette.background,
    fontFamily,
    fontSize: 13,
    fontWeight: '900',
  },
  brandName: {
    color: palette.text,
    fontFamily,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  brandDetail: {
    color: palette.textSecondary,
    fontFamily,
    fontSize: 10,
    marginTop: 2,
  },
  location: {
    color: palette.textSecondary,
    fontFamily,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  hero: {
    paddingTop: 28,
    paddingBottom: 32,
    gap: 26,
  },
  heroWide: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 40,
    paddingTop: 42,
    paddingBottom: 40,
  },
  identityPanel: {
    minHeight: 235,
    flex: 1,
    backgroundColor: palette.backgroundSelected,
    padding: 22,
    justifyContent: 'space-between',
    overflow: 'hidden',
    borderRadius: 20,
  },
  panelTopLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  panelLabel: {
    color: palette.textSecondary,
    fontFamily,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  panelNumber: {
    color: palette.accent,
    fontFamily,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  initialsWrap: {
    alignSelf: 'center',
    position: 'relative',
  },
  initials: {
    color: palette.brandNavy,
    fontFamily,
    fontSize: 96,
    fontWeight: '700',
    letterSpacing: -7,
    lineHeight: 104,
  },
  initialsAccent: {
    width: 12,
    height: 12,
    backgroundColor: palette.brandYellow,
    position: 'absolute',
    right: 2,
    top: 16,
    borderRadius: 6,
  },
  panelBottomLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  panelCaption: {
    color: palette.textSecondary,
    fontFamily,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  panelArrow: {
    color: palette.accent,
    fontFamily,
    fontSize: 20,
  },
  introduction: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  eyebrow: {
    color: palette.accent,
    fontFamily,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
    marginBottom: 10,
  },
  name: {
    color: palette.text,
    fontFamily,
    fontSize: 50,
    fontWeight: '700',
    letterSpacing: -2,
    lineHeight: 54,
  },
  surname: {
    color: palette.text,
    fontFamily,
    fontSize: 24,
    fontWeight: '500',
    letterSpacing: -0.5,
    lineHeight: 32,
  },
  summary: {
    color: palette.textSecondary,
    fontFamily,
    fontSize: 16,
    lineHeight: 25,
    marginTop: 18,
    maxWidth: 380,
  },
  githubButton: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
    backgroundColor: palette.accent,
    paddingHorizontal: 16,
    marginTop: 22,
    borderRadius: 12,
  },
  githubButtonPressed: {
    opacity: 0.75,
  },
  githubButtonText: {
    color: palette.background,
    fontFamily,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  githubArrow: {
    color: palette.background,
    fontFamily,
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
    fontFamily,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  sectionTitle: {
    color: palette.text,
    fontFamily,
    fontSize: 23,
    fontWeight: '600',
    letterSpacing: -0.5,
  },
  aboutContent: {
    flex: 1,
  },
  aboutText: {
    color: palette.textSecondary,
    fontFamily,
    fontSize: 15,
    lineHeight: 24,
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
    fontFamily,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  factValue: {
    color: palette.text,
    fontFamily,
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
    fontFamily,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
});