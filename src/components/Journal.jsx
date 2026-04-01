import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Image,
} from 'react-native';

const TOTAL   = 10;
const CHALLENGES = [
  {id: 'first', label: 'First Contact',     desc: 'Discover your first ghost',   goal: 1,  reward: '🔍'},
  {id: 'five',  label: 'Five Shadows',      desc: 'Discover 5 extinct species',  goal: 5,  reward: '🌿'},
  {id: 'all',   label: 'Memorial Complete', desc: 'Discover all 10 species',     goal: 10, reward: '🏆'},
];

export default function Journal({discoveries, onBack}) {
  const count    = discoveries.length;
  const pct      = Math.round((count / TOTAL) * 100);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backTxt}>←</Text>
        </TouchableOpacity>
        <View style={{flex: 1}}>
          <Text style={styles.headerLabel}>SIGHTINGS JOURNAL</Text>
          <Text style={styles.headerTitle}>{count} of {TOTAL} discovered</Text>
        </View>
      </View>

      {/* Progress bar */}
      <View style={styles.progressBg}>
        <View style={[styles.progressFill, {width: `${pct}%`}]} />
      </View>

      <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>

        {/* Challenges */}
        <Text style={styles.sectionLabel}>CHALLENGES</Text>
        {CHALLENGES.map((ch, i) => {
          const done = count >= ch.goal;
          const p    = Math.min(count / ch.goal, 1);
          return (
            <View key={ch.id} style={[styles.challengeCard, done && styles.challengeDone]}>
              <Text style={styles.challengeIcon}>{ch.reward}</Text>
              <View style={{flex: 1}}>
                <Text style={[styles.challengeName, done && {color: '#00FFB2'}]}>{ch.label}</Text>
                <Text style={styles.challengeDesc}>{ch.desc}</Text>
                <View style={styles.challengeBar}>
                  <View style={[styles.challengeFill, {width: `${p * 100}%`, backgroundColor: done ? '#00FFB2' : 'rgba(0,255,178,0.4)'}]} />
                </View>
              </View>
              <Text style={[styles.challengeProgress, done && {color: '#00FFB2'}]}>
                {done ? '✓' : `${count}/${ch.goal}`}
              </Text>
            </View>
          );
        })}

        {/* Sightings */}
        <Text style={[styles.sectionLabel, {marginTop: 24}]}>RECENT SIGHTINGS</Text>
        {discoveries.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTxt}>NO SIGHTINGS YET</Text>
          </View>
        ) : (
          [...discoveries].reverse().map((s, i) => (
            <View key={`${s.id}-${i}`} style={styles.sightingRow}>
              <Image source={{uri: s.imageUrl}} style={styles.sightingImg} />
              <View style={{flex: 1}}>
                <Text style={styles.sightingName}>{s.name}</Text>
                <Text style={styles.sightingMeta}>
                  {s.extinctYear < 0 ? `${Math.abs(s.extinctYear).toLocaleString()} BC` : s.extinctYear}
                  {'  ·  spotted '}
                  {new Date(s.foundAt).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}
                </Text>
              </View>
              <View style={[styles.dot, {backgroundColor: s.color}]} />
            </View>
          ))
        )}
        <View style={{height: 40}} />
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerTxt}>150 SPECIES ARE LOST EVERY SINGLE DAY</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#04090d'},
  header:    {flexDirection: 'row', alignItems: 'center', paddingTop: 52, paddingHorizontal: 20, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)', gap: 14},
  backBtn:   {width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', justifyContent: 'center', alignItems: 'center'},
  backTxt:   {color: 'rgba(255,255,255,0.4)', fontSize: 20},
  headerLabel:{fontSize: 9, letterSpacing: 4, color: '#00FFB2', fontFamily: 'monospace', marginBottom: 4},
  headerTitle:{fontFamily: 'Georgia', fontSize: 20, color: '#e8e4dc'},

  progressBg:   {height: 3, backgroundColor: 'rgba(255,255,255,0.06)', marginHorizontal: 20, borderRadius: 2, marginBottom: 20},
  progressFill: {height: '100%', backgroundColor: '#00FFB2', borderRadius: 2},

  sectionLabel: {fontSize: 9, letterSpacing: 4, color: 'rgba(255,255,255,0.2)', fontFamily: 'monospace', marginHorizontal: 20, marginBottom: 10},

  challengeCard: {marginHorizontal: 16, marginBottom: 8, padding: 14, backgroundColor: 'rgba(255,255,255,0.02)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)', borderRadius: 10, flexDirection: 'row', alignItems: 'center', gap: 12},
  challengeDone: {backgroundColor: 'rgba(0,255,178,0.04)', borderColor: 'rgba(0,255,178,0.18)'},
  challengeIcon: {fontSize: 22},
  challengeName: {fontFamily: 'Georgia', fontSize: 13, color: '#e8e4dc', marginBottom: 2},
  challengeDesc: {fontSize: 10, color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace', marginBottom: 6},
  challengeBar:  {height: 2, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 1},
  challengeFill: {height: '100%', borderRadius: 1},
  challengeProgress: {fontSize: 10, fontFamily: 'monospace', color: 'rgba(255,255,255,0.2)'},

  sightingRow: {flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.04)', gap: 14},
  sightingImg: {width: 44, height: 44, borderRadius: 8, opacity: 0.7},
  sightingName:{fontFamily: 'Georgia', fontSize: 15, color: '#e8e4dc', marginBottom: 4},
  sightingMeta:{fontSize: 10, color: 'rgba(255,255,255,0.28)', fontFamily: 'monospace'},
  dot:         {width: 7, height: 7, borderRadius: 3.5, opacity: 0.7},

  empty:    {alignItems: 'center', paddingVertical: 48},
  emptyIcon:{fontSize: 40, marginBottom: 12, opacity: 0.3},
  emptyTxt: {fontSize: 10, letterSpacing: 3, color: 'rgba(255,255,255,0.2)', fontFamily: 'monospace'},

  footer:    {paddingVertical: 14, paddingBottom: 28, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.04)', alignItems: 'center'},
  footerTxt: {fontSize: 9, letterSpacing: 2, color: 'rgba(255,255,255,0.1)', fontFamily: 'monospace'},
});
