import React, {useEffect, useRef} from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Animated, Linking, Image,
} from 'react-native';

export default function InfoCard({species, onClose}) {
  const slideAnim = useRef(new Animated.Value(700)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: 0, damping: 28, stiffness: 260, useNativeDriver: true,
    }).start();
  }, []);

  function handleClose() {
    Animated.timing(slideAnim, {
      toValue: 700, duration: 240, useNativeDriver: true,
    }).start(onClose);
  }

  const year = species.extinctYear < 0
    ? `${Math.abs(species.extinctYear).toLocaleString()} BC`
    : String(species.extinctYear);

  return (
    <View style={styles.overlay}>
      <TouchableOpacity style={StyleSheet.absoluteFill} onPress={handleClose} />
      <Animated.View style={[styles.sheet, {transform: [{translateY: slideAnim}]}]}>

        {/* Drag handle */}
        <View style={styles.handle} />

        {/* Image header */}
        <View style={styles.imgWrap}>
          <Image source={{uri: species.imageUrl}} style={styles.img} resizeMode="cover" />
          <View style={[styles.accentLine, {backgroundColor: species.color}]} />
        </View>

        {/* Close button */}
        <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
          <Text style={styles.closeTxt}>✕</Text>
        </TouchableOpacity>

        <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
          <Text style={styles.name}>{species.name}</Text>
          <Text style={styles.sci}>{species.scientificName}</Text>

          <View style={[styles.badge, {borderColor: species.color + '40', backgroundColor: species.color + '15'}]}>
            <Text style={[styles.badgeTxt, {color: species.color}]}>
              EXTINCT · {year}
            </Text>
          </View>

          <View style={[styles.quote, {borderLeftColor: species.color}]}>
            <Text style={styles.quoteTxt}>{species.fact}</Text>
          </View>

          <View style={styles.causeBox}>
            <Text style={styles.causeLabel}>CAUSE OF EXTINCTION</Text>
            <Text style={styles.causeTxt}>{species.cause}</Text>
          </View>

          <Text style={styles.region}>📍  {species.region}</Text>

          <TouchableOpacity
            style={[styles.cta, {borderColor: species.color + '50', backgroundColor: species.color + '12'}]}
            onPress={() => Linking.openURL(species.conservation)}>
            <Text style={[styles.ctaTxt, {color: species.color}]}>
              SUPPORT CONSERVATION →
            </Text>
          </TouchableOpacity>

          <View style={{height: 40}} />
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end', zIndex: 20},
  sheet:   {backgroundColor: '#080f0c', borderTopLeftRadius: 22, borderTopRightRadius: 22, maxHeight: '85%', borderWidth: 1, borderColor: 'rgba(255,255,255,0.07)'},
  handle:  {width: 36, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.12)', alignSelf: 'center', marginTop: 14},

  imgWrap:    {height: 190, overflow: 'hidden'},
  img:        {width: '100%', height: '100%', opacity: 0.55},
  accentLine: {position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, opacity: 0.8},

  closeBtn: {position: 'absolute', top: 22, right: 16, width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(0,0,0,0.55)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center'},
  closeTxt: {color: 'rgba(255,255,255,0.6)', fontSize: 14},

  body: {paddingHorizontal: 22, paddingTop: 18},

  name:  {fontFamily: 'Georgia', fontSize: 24, color: '#e8e4dc', marginBottom: 4},
  sci:   {fontFamily: 'Georgia', fontSize: 13, color: 'rgba(232,228,220,0.35)', fontStyle: 'italic', marginBottom: 10},
  badge: {alignSelf: 'flex-start', borderWidth: 1, borderRadius: 4, paddingHorizontal: 10, paddingVertical: 4, marginBottom: 16},
  badgeTxt: {fontSize: 9, letterSpacing: 2, fontFamily: 'monospace'},

  quote:    {borderLeftWidth: 2, paddingLeft: 14, marginBottom: 16},
  quoteTxt: {fontFamily: 'Georgia', fontStyle: 'italic', fontSize: 15, color: 'rgba(232,228,220,0.62)', lineHeight: 24},

  causeBox:   {backgroundColor: 'rgba(255,255,255,0.025)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)', borderRadius: 10, padding: 14, marginBottom: 14},
  causeLabel: {fontSize: 9, letterSpacing: 3, color: 'rgba(255,255,255,0.22)', fontFamily: 'monospace', marginBottom: 6},
  causeTxt:   {fontFamily: 'Georgia', fontSize: 14, color: 'rgba(232,228,220,0.65)', lineHeight: 22},

  region: {fontSize: 12, color: 'rgba(255,255,255,0.3)', fontFamily: 'monospace', marginBottom: 20},

  cta:    {borderWidth: 1, borderRadius: 8, paddingVertical: 14, alignItems: 'center', marginBottom: 8},
  ctaTxt: {fontSize: 11, letterSpacing: 3, fontFamily: 'monospace'},
});
