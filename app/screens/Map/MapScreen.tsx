import { Text } from '@/components/ui/text';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Polygon } from 'react-native-maps';

const buildingData = require('@/mapdata/locations.json');

interface Location {
  coordinates: { latitude: number; longitude: number }[];
  holes: { latitude: number; longitude: number }[][];
  name: string;
  type: string;
}

const determineColour = (type: string, visited: boolean): string => {
  if (visited == false) return "rgba(75, 75, 75, 0.6)"

  switch (type) {
    case "building":
      return `rgba(142, 209, 240, 1)`
    case "grass":
      return `rgba(40, 205, 100, 1)`
    default:
      return `rgba(218, 81, 95, 1)` // Red for oh no!
  }
}

const MapScreen = () => {
  return (
    <SafeAreaView>
      <Text>Journey Map</Text>
      <MapView
        style={{ width: '100%', height: 600 }}
        initialRegion={{
          latitude: -33.917347,  // this is UNSW
          longitude: 151.231267,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        showsPointsOfInterest={false}
      >
        {buildingData.map((location: Location, index: number) => (
          <Polygon
            key={index}
            coordinates={location.coordinates}
            holes={location.holes}
            fillColor={determineColour(location.type, true)}
            strokeColor="rgba(0, 0, 0, 0)"
            strokeWidth={1}
            tappable={true}
            onPress={() => {
              console.log(location.name);
            }}
          />
        ))}
      </MapView>
    </SafeAreaView>
  );
};

export default MapScreen;
