import { LatLng } from 'react-native-maps';

interface LocationData {
  coordinates: LatLng[];
  holes: LatLng[][];
  name: string;
  type: string;
  center: LatLng;
}

export default LocationData;
