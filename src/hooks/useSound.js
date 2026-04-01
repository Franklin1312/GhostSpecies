// Sound is synthesized via tone generation — no audio files needed
// For richer sounds, replace with react-native-sound + actual .mp3 files
// placed in android/app/src/main/res/raw/

export function useSound() {
  // Placeholder — wire up react-native-sound here if you have audio files
  function playAnimalSound(type) {
    // Example with react-native-sound:
    // const sound = new Sound(`${type}.mp3`, Sound.MAIN_BUNDLE, err => {
    //   if (!err) sound.play()
    // })
    console.log('Playing sound:', type);
  }

  function playScanTick() {
    console.log('Scan tick');
  }

  return {playAnimalSound, playScanTick};
}
