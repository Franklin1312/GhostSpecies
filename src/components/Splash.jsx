import React, {useEffect, useRef, useState} from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Animated, StatusBar,
} from 'react-native';

const SPECIES_PER_DAY = 150;
const MS_PER_SPECIES  = (24 * 60 * 60 * 1000) / SPECIES_PER_DAY;

export default function Splash({onEnter}) {
  const [step, setStep]           = useState(0);
  const [lostToday, setLostToday] = useState(0);

  const fadeTitle  = useRef(new Animated.Value(0)).current;
  const fadeTag    = useRef(new Animated.Value(0)).current;
  const fadeBtn    = useRef(new Animated.Value(0)).current;
  const fadeFooter = useRef(new Animated.Value(0)).current;
  const floatAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Floating ghost emoji
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {toValue: -14, duration: 1800, useNativeDriver: true}),
        Animated.timing(floatAnim, {toValue: 0,   duration: 1800, useNativeDriver: true}),
      ]),
    ).start();

    // Staggered fade-ins
    setTimeout(() => Animated.timing(fadeTitle,  {toValue: 1, duration: 900, useNativeDriver: true}).start(), 600);
    setTimeout(() => Animated.timing(fadeTag,    {toValue: 1, duration: 900, useNativeDriver: true}).start(), 1800);
    setTimeout(() => Animated.timing(fadeBtn,    {toValue: 1, duration: 700, useNativeDriver: true}).start(), 3000);
    setTimeout(() => {
      Animated.timing(fadeFooter, {toValue: 1, duration: 800, useNativeDriver: true}).start();
      setStep(4);
    }, 3400);
  }, []);

  // Live extinction counter
  useEffect(() => {
    if (step < 4) return;
    const now     = new Date();
    const midnight = new Date(now); midnight.setHours(0, 0, 0, 0);
    const already  = Math.floor((now - midnight) / MS_PER_SPECIES);
    setLostToday(already);
    const iv = setInterval(() => setLostToday(p => p + 1), MS_PER_SPECIES);
    return () => clearInterval(iv);
  }, [step]);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* Ghost emoji */}
      <Animated.Text style={[styles.ghost, {transform: [{translateY: floatAnim}]}]}>
        🦣
      </Animated.Text>

      {/* App name */}
      <Animated.View style={{opacity: fadeTitle, alignItems: 'center', marginBottom: 8}}>
        <Text style={styles.title}>
          GHOST<Text style={styles.titleGreen}>SPECIES</Text>
        </Text>
        <Text style={styles.subtitle}>AR Memorial · Extinct Animals</Text>
      </Animated.View>

      {/* Tagline */}
      <Animated.Text style={[styles.tagline, {opacity: fadeTag}]}>
        {"\"We only protect what we love,\nand we only love what we know.\""}
      </Animated.Text>

      {/* CTA */}
      <Animated.View style={{opacity: fadeBtn, marginTop: 36}}>
        <TouchableOpacity style={styles.btn} onPress={onEnter}>
          <Text style={styles.btnTxt}>BEGIN SCANNING</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Live counter */}
      <Animated.View style={[styles.footer, {opacity: fadeFooter}]}>
        <View style={styles.dot} />
        <View style={styles.footerCol}>
          <Text style={styles.footerLabel}>SPECIES LOST TODAY</Text>
          <Text style={styles.footerCount}>{lostToday.toLocaleString()}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.footerCol}>
          <Text style={styles.footerLabel}>PER YEAR</Text>
          <Text style={[styles.footerCount, {color: 'rgba(255,255,255,0.3)'}]}>~55,000</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const TEAL = '#00FFB2';

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#04090d', alignItems: 'center', justifyContent: 'center'},
  ghost:     {fontSize: 96, marginBottom: 28},
  title:     {fontFamily: 'Georgia', fontSize: 42, fontWeight: '700', color: '#e8e4dc', letterSpacing: 8},
  titleGreen:{color: TEAL},
  subtitle:  {fontSize: 10, letterSpacing: 4, color: 'rgba(255,255,255,0.2)', fontFamily: 'monospace', marginTop: 8},
  tagline:   {fontFamily: 'Georgia', fontStyle: 'italic', fontSize: 15, color: 'rgba(232,228,220,0.38)', textAlign: 'center', lineHeight: 26, paddingHorizontal: 40, marginTop: 20},
  btn:       {borderWidth: 1.5, borderColor: TEAL, borderRadius: 2, paddingHorizontal: 48, paddingVertical: 15},
  btnTxt:    {fontSize: 12, letterSpacing: 6, color: TEAL, fontFamily: 'monospace'},

  footer:     {position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingBottom: 40, paddingTop: 16, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.04)', gap: 16},
  dot:        {width: 6, height: 6, borderRadius: 3, backgroundColor: '#ff4444'},
  footerCol:  {alignItems: 'center'},
  footerLabel:{fontSize: 9, letterSpacing: 2, color: 'rgba(255,255,255,0.18)', fontFamily: 'monospace', marginBottom: 3},
  footerCount:{fontSize: 22, fontFamily: 'monospace', fontWeight: '700', color: '#ff6b6b'},
  divider:    {width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.06)'},
});
