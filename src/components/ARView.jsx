import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  StatusBar,
  Platform,
} from 'react-native';
import {ViroARSceneNavigator} from '@viro-community/react-viro';
import ARScene from './ARScene';
import InfoCard from './InfoCard';
import {useSound} from '../hooks/useSound';

export default function ARView({discoveries, onDiscover, onJournal, nearbySpecies}) {
  const {playAnimalSound, playScanTick} = useSound();

  const [activeSpecies, setActiveSpecies] = useState(null);
  const [showInfo, setShowInfo]           = useState(false);
  const [scanning, setScanning]           = useState(false);
  const [arActive, setArActive]           = useState(false);
  const [lastSeenId, setLastSeenId]       = useState(null);

  const scanAnim  = useRef(new Animated.Value(1)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;

  function handleScan() {
    if (scanning || nearbySpecies.length === 0) return;
    playScanTick();
    setScanning(true);
    setArActive(false);
    setActiveSpecies(null);
    setShowInfo(false);

    // Pulse animation on scan button
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, {toValue: 1.18, duration: 500, useNativeDriver: true}),
        Animated.timing(scanAnim, {toValue: 1,    duration: 500, useNativeDriver: true}),
      ]),
      {iterations: 4},
    ).start();

    setTimeout(() => {
      const pool = nearbySpecies.filter(s => s.id !== lastSeenId);
      const pick = pool.length > 0
        ? pool[Math.floor(Math.random() * pool.length)]
        : nearbySpecies[0];

      setActiveSpecies(pick);
      setLastSeenId(pick.id);
      setScanning(false);
      setArActive(true);
      onDiscover(pick);

      // Fade in AR view
      Animated.timing(fadeAnim, {toValue: 1, duration: 600, useNativeDriver: true}).start();
      setTimeout(() => playAnimalSound(pick.sound), 400);
    }, 2400);
  }

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* ── VIRO AR SCENE — full screen ── */}
      {arActive && activeSpecies && (
        <Animated.View style={[StyleSheet.absoluteFill, {opacity: fadeAnim}]}>
          <ViroARSceneNavigator
            autofocus
            worldAlignment="GravityAndHeading"
            initialScene={{scene: ARScene}}
            viroAppProps={{
              species: activeSpecies,
              onAnimalPlaced: () => {},
            }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
      )}

      {/* Dark bg when not in AR */}
      {!arActive && <View style={styles.darkBg} />}

      {/* ── AR CORNER BRACKETS ── */}
      <View style={[styles.corner, styles.tl]} />
      <View style={[styles.corner, styles.tr]} />
      <View style={[styles.corner, styles.bl]} />
      <View style={[styles.corner, styles.br]} />

      {/* ── TOP BAR ── */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.appName}>GHOSTSPECIES</Text>
          <Text style={styles.statusText}>
            {arActive ? '● AR ACTIVE' : scanning ? '◌ SCANNING...' : '○ READY'}
          </Text>
        </View>
        <TouchableOpacity style={styles.journalBtn} onPress={onJournal}>
          <Text style={styles.journalText}>
            JOURNAL{discoveries.length > 0 ? ` (${discoveries.length})` : ''}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ── CENTRE HINT ── */}
      {!scanning && !arActive && (
        <View style={styles.centreHint}>
          <Text style={styles.hintText}>
            {'PRESS SCAN\nTHEN TAP A FLAT SURFACE\nTO PLACE THE ANIMAL'}
          </Text>
        </View>
      )}

      {scanning && (
        <View style={styles.centreHint}>
          <View style={styles.scanRing}>
            <View style={styles.scanDot} />
          </View>
          <Text style={styles.scanningText}>SCANNING HABITAT...</Text>
        </View>
      )}

      {/* ── BOTTOM CONTROLS ── */}
      {!showInfo && (
        <View style={styles.bottomControls}>
          {arActive && activeSpecies && (
            <TouchableOpacity
              style={styles.storyBtn}
              onPress={() => setShowInfo(true)}>
              <Text style={styles.storyBtnText}>LEARN ITS STORY</Text>
            </TouchableOpacity>
          )}

          <Animated.View style={{transform: [{scale: scanAnim}]}}>
            <TouchableOpacity
              style={[styles.scanBtn, scanning && styles.scanBtnOff]}
              onPress={handleScan}
              disabled={scanning}>
              <Text style={[styles.scanBtnText, scanning && styles.scanBtnTextOff]}>
                {scanning ? '···' : 'SCAN'}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      )}

      {/* ── INFO CARD ── */}
      {showInfo && activeSpecies && (
        <InfoCard
          species={activeSpecies}
          onClose={() => setShowInfo(false)}
        />
      )}
    </View>
  );
}

const TEAL = '#00FFB2';
const BG   = '#04090d';

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: BG},
  darkBg:    {...StyleSheet.absoluteFillObject, backgroundColor: BG},

  topBar: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 40 : 52,
    left: 0, right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  appName:    {fontSize: 11, letterSpacing: 4, color: TEAL, fontFamily: 'monospace'},
  statusText: {fontSize: 9,  letterSpacing: 2, color: 'rgba(255,255,255,0.35)', fontFamily: 'monospace', marginTop: 4},

  journalBtn:  {backgroundColor: 'rgba(0,0,0,0.5)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)', borderRadius: 4, paddingHorizontal: 14, paddingVertical: 8},
  journalText: {fontSize: 10, letterSpacing: 2, color: 'rgba(255,255,255,0.7)', fontFamily: 'monospace'},

  corner: {position: 'absolute', width: 22, height: 22, borderColor: 'rgba(0,255,178,0.5)', zIndex: 5},
  tl: {top: 100, left: 20,   borderTopWidth: 1.5,    borderLeftWidth: 1.5},
  tr: {top: 100, right: 20,  borderTopWidth: 1.5,    borderRightWidth: 1.5},
  bl: {bottom: 140, left: 20,  borderBottomWidth: 1.5, borderLeftWidth: 1.5},
  br: {bottom: 140, right: 20, borderBottomWidth: 1.5, borderRightWidth: 1.5},

  centreHint: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center', alignItems: 'center', zIndex: 5,
  },
  hintText:    {fontSize: 11, letterSpacing: 3, color: 'rgba(255,255,255,0.18)', fontFamily: 'monospace', textAlign: 'center', lineHeight: 24},
  scanningText:{fontSize: 11, letterSpacing: 3, color: TEAL, fontFamily: 'monospace', marginTop: 16, textAlign: 'center'},
  scanRing:    {width: 70, height: 70, borderRadius: 35, borderWidth: 1.5, borderColor: TEAL, justifyContent: 'center', alignItems: 'center'},
  scanDot:     {width: 10, height: 10, borderRadius: 5, backgroundColor: TEAL},

  bottomControls: {
    position: 'absolute', bottom: 48, left: 0, right: 0,
    alignItems: 'center', gap: 14, zIndex: 10,
  },
  storyBtn:     {backgroundColor: 'rgba(0,0,0,0.5)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', borderRadius: 22, paddingHorizontal: 24, paddingVertical: 11},
  storyBtnText: {fontSize: 10, letterSpacing: 3, color: 'rgba(255,255,255,0.75)', fontFamily: 'monospace'},

  scanBtn:        {width: 76, height: 76, borderRadius: 38, backgroundColor: 'rgba(0,0,0,0.55)', borderWidth: 2, borderColor: TEAL, justifyContent: 'center', alignItems: 'center'},
  scanBtnOff:     {borderColor: 'rgba(0,255,178,0.2)'},
  scanBtnText:    {fontSize: 11, letterSpacing: 3, color: TEAL, fontFamily: 'monospace'},
  scanBtnTextOff: {color: 'rgba(0,255,178,0.3)'},
});
