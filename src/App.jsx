import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import Splash   from './components/Splash';
import ARView   from './components/ARView';
import Journal  from './components/Journal';
import {useLocation} from './hooks/useLocation';

export default function App() {
  const [screen, setScreen]           = useState('splash');
  const [discoveries, setDiscoveries] = useState([]);
  const {nearbySpecies, locationStatus, locationLabel} = useLocation();

  function addDiscovery(species) {
    setDiscoveries(prev => {
      if (prev.find(s => s.id === species.id)) return prev;
      return [...prev, {...species, foundAt: new Date().toISOString()}];
    });
  }

  return (
    <View style={styles.root}>
      {screen === 'splash' && (
        <Splash onEnter={() => setScreen('ar')} />
      )}
      {screen === 'ar' && (
        <ARView
          discoveries={discoveries}
          onDiscover={addDiscovery}
          onJournal={() => setScreen('journal')}
          nearbySpecies={nearbySpecies}
          locationStatus={locationStatus}
          locationLabel={locationLabel}
        />
      )}
      {screen === 'journal' && (
        <Journal
          discoveries={discoveries}
          onBack={() => setScreen('ar')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: '#04090d'},
});
