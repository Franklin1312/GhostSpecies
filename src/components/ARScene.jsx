import React, {useState} from 'react';
import {StyleSheet} from 'react-native';
import {
  ViroARScene,
  ViroARPlaneSelector,
  Viro3DObject,
  ViroAmbientLight,
  ViroDirectionalLight,
  ViroSpotLight,
  ViroNode,
  ViroAnimations,
  ViroText,
  ViroQuad,
  ViroMaterials,
} from '@viro-community/react-viro';

// Ghost float animation — animal bobs up and down
ViroAnimations.registerAnimations({
  ghostFloat: {
    properties: {positionY: '+=0.06'},
    duration: 2000,
    easing: 'EaseInEaseOut',
  },
  ghostSink: {
    properties: {positionY: '-=0.06'},
    duration: 2000,
    easing: 'EaseInEaseOut',
  },
  ghostLoop: [['ghostFloat', 'ghostSink']],
  // Appear animation
  appear: {
    properties: {scaleX: 1, scaleY: 1, scaleZ: 1, opacity: 0.85},
    duration: 800,
    easing: 'Bounce',
  },
});

// Semi-transparent ghost material
ViroMaterials.createMaterials({
  ghostMaterial: {
    lightingModel: 'PBR',
    diffuseColor: '#ffffff',
    transparent: true,
    blendMode: 'Alpha',
  },
  shadowCircle: {
    diffuseColor: '#00000055',
  },
});

// Map species id → model file in assets/models/
// User drops .glb files in android/app/src/main/assets/models/
const MODEL_FILES = {
  woolly_mammoth:   {uri: 'file:///android_asset/models/mammoth.glb'},
  dodo:             {uri: 'file:///android_asset/models/dodo.glb'},
  thylacine:        {uri: 'file:///android_asset/models/thylacine.glb'},
  saber_tooth:      {uri: 'file:///android_asset/models/sabertooth.glb'},
  passenger_pigeon: {uri: 'file:///android_asset/models/pigeon.glb'},
  great_auk:        {uri: 'file:///android_asset/models/great_auk.glb'},
  irish_elk:        {uri: 'file:///android_asset/models/irish_elk.glb'},
  quagga:           {uri: 'file:///android_asset/models/quagga.glb'},
  western_black_rhino: {uri: 'file:///android_asset/models/rhino.glb'},
  golden_toad:      {uri: 'file:///android_asset/models/toad.glb'},
};

export default function ARScene({arSceneNavigator}) {
  const {species, onAnimalPlaced} = arSceneNavigator.viroAppProps;
  const [placed, setPlaced]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(false);

  const modelSource = MODEL_FILES[species.id];
  const modelScale  = species.modelScale || [0.005, 0.005, 0.005];

  function handlePlaneSelected() {
    setPlaced(true);
    setLoading(true);
    if (onAnimalPlaced) onAnimalPlaced();
  }

  return (
    <ViroARScene>
      {/* ── LIGHTING ── */}
      <ViroAmbientLight color="#ffffff" intensity={180} />
      <ViroDirectionalLight
        color="#fff5e6"
        direction={[0.2, -1, -0.5]}
        intensity={350}
        castsShadow={true}
        shadowOpacity={0.45}
        shadowOrthographicSize={10}
      />
      <ViroSpotLight
        innerAngle={5}
        outerAngle={50}
        direction={[0, -1, -0.2]}
        position={[0, 4, 0]}
        color="#ffffff"
        intensity={250}
        castsShadow={true}
      />

      {/* ── PLANE DETECTION ── tap detected surface to place animal */}
      {!placed && (
        <ViroARPlaneSelector
          minHeight={0.05}
          minWidth={0.05}
          alignment="Horizontal"
          onPlaneSelected={handlePlaneSelected}
        />
      )}

      {/* ── 3D ANIMAL ── */}
      {placed && modelSource && !error && (
        <ViroNode
          position={[0, 0, -1.8]}
          animation={{name: 'appear', run: true, loop: false}}>

          {/* The actual 3D model */}
          <Viro3DObject
            source={modelSource}
            scale={modelScale}
            type="GLB"
            opacity={0.85}
            animation={{name: 'ghostLoop', run: true, loop: true}}
            onLoadStart={() => setLoading(true)}
            onLoadEnd={() => setLoading(false)}
            onError={() => {
              setError(true);
              setLoading(false);
            }}
            materials={['ghostMaterial']}
          />

          {/* Ground shadow ellipse */}
          <ViroQuad
            position={[0, -0.01, 0]}
            rotation={[-90, 0, 0]}
            width={0.8}
            height={0.8}
            materials={['shadowCircle']}
            opacity={0.5}
          />

          {/* Species name floating above */}
          <ViroText
            text={species.name}
            position={[0, 0.8, 0]}
            scale={[0.25, 0.25, 0.25]}
            style={{
              fontFamily: 'Georgia',
              fontSize: 28,
              color: species.color || '#00FFB2',
              textAlignVertical: 'center',
              textAlign: 'center',
            }}
          />
        </ViroNode>
      )}

      {/* ── LOADING TEXT ── */}
      {placed && loading && (
        <ViroText
          text={'Summoning ' + species.name + '...'}
          position={[0, 0, -1.8]}
          scale={[0.2, 0.2, 0.2]}
          style={{
            fontFamily: 'Courier',
            fontSize: 20,
            color: '#00FFB2',
            textAlign: 'center',
          }}
        />
      )}

      {/* ── ERROR — model file missing ── */}
      {placed && error && (
        <ViroText
          text={'Model not found.\nAdd ' + species.modelFile + '\nto assets/models/'}
          position={[0, 0, -1.8]}
          scale={[0.18, 0.18, 0.18]}
          style={{
            fontFamily: 'Courier',
            fontSize: 18,
            color: '#F87171',
            textAlign: 'center',
          }}
        />
      )}

      {/* ── TAP HINT ── */}
      {!placed && (
        <ViroText
          text={'Point at a flat surface\nand tap to place'}
          position={[0, -0.3, -1.2]}
          scale={[0.2, 0.2, 0.2]}
          style={{
            fontFamily: 'Courier',
            fontSize: 20,
            color: '#ffffff',
            textAlign: 'center',
          }}
        />
      )}
    </ViroARScene>
  );
}
