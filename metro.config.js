const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const config = {
  resolver: {
    assetExts: [
      'glb', 'gltf', 'obj', 'mtl', 'bin', 'fbx', 'hdr',
      'png', 'jpg', 'jpeg', 'gif', 'webp', 'svg',
      'ttf', 'otf', 'woff', 'woff2',
      'mp3', 'wav', 'aac',
    ],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
