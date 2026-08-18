import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const {width} = Dimensions.get('window');
const CARD_WIDTH = (width - 56) / 2;

// Premium color palette
const COLORS = {
  // Dark background tones
  bgPrimary: '#0A0E21',
  bgSecondary: '#111633',
  bgCard: '#1A1F3D',
  bgCardLight: '#222856',

  // Accent gradients
  accentPrimary: '#6C63FF', // Purple
  accentSecondary: '#00D4AA', // Teal/Mint
  accentGold: '#FFD700', // Gold
  accentPink: '#FF6B9D', // Pink
  accentOrange: '#FF8C42', // Orange
  accentCyan: '#00E5FF', // Cyan

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A4C1',
  textMuted: '#6B6F8D',

  // Status
  success: '#00E676',
  successBg: 'rgba(0, 230, 118, 0.15)',

  // Borders & Shadows
  border: 'rgba(108, 99, 255, 0.2)',
  shadow: 'rgba(108, 99, 255, 0.3)',
  glassBg: 'rgba(26, 31, 61, 0.8)',
};

interface TimeSlot {
  time: string;
  result: string | null;
  color1: string;
  color2: string;
}

const timeSlots: TimeSlot[] = [
  {time: '11:00 AM', result: '21', color1: '#6C63FF', color2: '#A855F7'},
  {time: '1:00 PM', result: null, color1: '#00D4AA', color2: '#00E5FF'},
  {time: '3:00 PM', result: null, color1: '#FF6B9D', color2: '#FF8C42'},
  {time: '5:00 PM', result: null, color1: '#3B82F6', color2: '#6C63FF'},
  {time: '7:00 PM', result: null, color1: '#F59E0B', color2: '#FFD700'},
  {time: '9:00 PM', result: null, color1: '#EF4444', color2: '#FF6B9D'},
];

interface NavButton {
  label: string;
  icon: string;
  color: string;
}

const navButtons: NavButton[] = [
  {label: 'Thai 3D Results', icon: '🇹🇭', color: '#6C63FF'},
  {label: '2D Results', icon: '🎯', color: '#00D4AA'},
  {label: 'Dubai 3D', icon: '🏙️', color: '#FF8C42'},
  {label: 'Holidays', icon: '📅', color: '#FF6B9D'},
];

// Animated Pulse Dot Component
const PulseDot: React.FC = () => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.4,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  return (
    <View style={styles.pulseDotContainer}>
      <Animated.View
        style={[
          styles.pulseDotOuter,
          {transform: [{scale: pulseAnim}]},
        ]}
      />
      <View style={styles.pulseDotInner} />
    </View>
  );
};

// Time Slot Card Component
const TimeSlotCard: React.FC<{
  slot: TimeSlot;
  index: number;
}> = ({slot, index}) => {
  const slideAnim = useRef(new Animated.Value(50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay: index * 100,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [slideAnim, fadeAnim, index]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const hasResult = slot.result !== null;

  return (
    <Animated.View
      style={[
        {
          opacity: fadeAnim,
          transform: [{translateY: slideAnim}, {scale: scaleAnim}],
        },
      ]}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.timeSlotCard,
          hasResult && styles.timeSlotCardActive,
        ]}>
        {/* Gradient-like top bar */}
        <View
          style={[
            styles.timeSlotGradientBar,
            {backgroundColor: slot.color1},
          ]}
        />
        <View style={styles.timeSlotContent}>
          <Text style={styles.timeSlotTime}>{slot.time}</Text>
          {hasResult ? (
            <View style={styles.resultContainer}>
              <Text style={[styles.resultText, {color: slot.color1}]}>
                {slot.result}
              </Text>
            </View>
          ) : (
            <View style={styles.pendingContainer}>
              <Text style={styles.pendingDash}>—</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

// Nav Button Component
const NavButtonComponent: React.FC<{
  item: NavButton;
  index: number;
}> = ({item, index}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      delay: 600 + index * 80,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim, index]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.93,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{scale: scaleAnim}],
        width: CARD_WIDTH,
      }}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.navButton}>
        <View
          style={[
            styles.navButtonIcon,
            {backgroundColor: item.color + '20'},
          ]}>
          <Text style={styles.navButtonEmoji}>{item.icon}</Text>
        </View>
        <Text style={styles.navButtonLabel}>{item.label}</Text>
        <View style={[styles.navButtonArrow, {backgroundColor: item.color + '30'}]}>
          <Text style={[styles.navButtonArrowText, {color: item.color}]}>›</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const HomeScreen: React.FC = () => {
  const mainNumberAnim = useRef(new Animated.Value(0)).current;
  const headerSlideAnim = useRef(new Animated.Value(-30)).current;
  const [currentTime] = useState('2026-08-11 11:00:00');

  useEffect(() => {
    Animated.parallel([
      Animated.spring(mainNumberAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(headerSlideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [mainNumberAnim, headerSlideAnim]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bgPrimary} />

      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          {transform: [{translateY: headerSlideAnim}]},
        ]}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerIcon}>💎</Text>
            <View>
              <Text style={styles.headerTitle}>Millionaire</Text>
              <Text style={styles.headerSubtitle}>Dubai</Text>
            </View>
          </View>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>LIVE</Text>
            <PulseDot />
          </View>
        </View>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Main Result Card */}
        <Animated.View
          style={[
            styles.mainResultCard,
            {
              transform: [
                {
                  scale: mainNumberAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.8, 1],
                  }),
                },
              ],
              opacity: mainNumberAnim,
            },
          ]}>
          {/* Decorative corner accents */}
          <View style={[styles.cornerAccent, styles.cornerTopLeft]} />
          <View style={[styles.cornerAccent, styles.cornerTopRight]} />
          <View style={[styles.cornerAccent, styles.cornerBottomLeft]} />
          <View style={[styles.cornerAccent, styles.cornerBottomRight]} />

          <Text style={styles.mainResultLabel}>Latest Result</Text>
          <Text style={styles.mainResultNumber}>21</Text>

          {/* Updated Status */}
          <View style={styles.updatedContainer}>
            <View style={styles.updatedBadge}>
              <Text style={styles.checkIcon}>✓</Text>
              <Text style={styles.updatedText}>
                Updated : {currentTime}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Time Slots Section */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionLine} />
          <Text style={styles.sectionTitle}>Today's Schedule</Text>
          <View style={styles.sectionLine} />
        </View>

        <View style={styles.timeSlotsGrid}>
          {timeSlots.map((slot, index) => (
            <TimeSlotCard key={slot.time} slot={slot} index={index} />
          ))}
        </View>

        {/* Navigation Section */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionLine} />
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.sectionLine} />
        </View>

        <View style={styles.navGrid}>
          {navButtons.map((item, index) => (
            <NavButtonComponent key={item.label} item={item} index={index} />
          ))}
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },

  // Header
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: COLORS.bgSecondary,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    elevation: 10,
    shadowColor: COLORS.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIcon: {
    fontSize: 28,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.accentGold,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 8,
  },
  headerBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#EF4444',
    letterSpacing: 2,
  },

  // Pulse Dot
  pulseDotContainer: {
    width: 10,
    height: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseDotOuter: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(239, 68, 68, 0.3)',
  },
  pulseDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EF4444',
  },

  // Scroll
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  // Main Result Card
  mainResultCard: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 28,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 8,
    shadowColor: COLORS.shadow,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 16,
    overflow: 'hidden',
  },
  cornerAccent: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: COLORS.accentPrimary,
  },
  cornerTopLeft: {
    top: 12,
    left: 12,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderTopLeftRadius: 8,
  },
  cornerTopRight: {
    top: 12,
    right: 12,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderTopRightRadius: 8,
  },
  cornerBottomLeft: {
    bottom: 12,
    left: 12,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderBottomLeftRadius: 8,
  },
  cornerBottomRight: {
    bottom: 12,
    right: 12,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderBottomRightRadius: 8,
  },
  mainResultLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  mainResultNumber: {
    fontSize: 96,
    fontWeight: '900',
    color: COLORS.textPrimary,
    letterSpacing: 4,
    textShadowColor: COLORS.accentPrimary,
    textShadowOffset: {width: 0, height: 0},
    textShadowRadius: 30,
  },
  updatedContainer: {
    marginTop: 16,
  },
  updatedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.successBg,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  checkIcon: {
    fontSize: 14,
    color: COLORS.success,
    fontWeight: '800',
  },
  updatedText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.success,
    letterSpacing: 0.3,
  },

  // Section Header
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 16,
    gap: 12,
  },
  sectionLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },

  // Time Slots Grid
  timeSlotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  timeSlotCard: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.bgCard,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  timeSlotCardActive: {
    borderColor: 'rgba(108, 99, 255, 0.5)',
    elevation: 8,
    shadowColor: COLORS.accentPrimary,
    shadowOpacity: 0.3,
  },
  timeSlotGradientBar: {
    height: 4,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  timeSlotContent: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  timeSlotTime: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: 0.5,
  },
  resultContainer: {
    marginTop: 8,
    backgroundColor: 'rgba(108, 99, 255, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 12,
  },
  resultText: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 2,
  },
  pendingContainer: {
    marginTop: 8,
    paddingHorizontal: 20,
    paddingVertical: 6,
  },
  pendingDash: {
    fontSize: 24,
    fontWeight: '300',
    color: COLORS.textMuted,
  },

  // Nav Grid
  navGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  navButton: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  navButtonIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  navButtonEmoji: {
    fontSize: 20,
  },
  navButtonLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  navButtonArrow: {
    marginTop: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonArrowText: {
    fontSize: 20,
    fontWeight: '700',
  },

  // Bottom
  bottomSpacer: {
    height: 40,
  },
});

export default HomeScreen;
