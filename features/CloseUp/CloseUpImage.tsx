import {
  updateUserZoomLevel,
  getCloseUpImageUrl,
  getCloseUpRoundData,
} from '@/services/closeUpService';
import { ZoomOut } from 'lucide-react-native';
import { ActivityIndicator, Image, TouchableOpacity, View } from 'react-native';
import { Text } from '@/components/library/ui/text';
import { useState, useEffect } from 'react';
import { useAlerts } from '@/hooks/useAlerts';

interface CloseUpImageProps {
  zoomLevel: number | undefined;
  setZoomLevel: (level: number) => void;
  currLocation: string | undefined;
  penalty: number | undefined;
  roundId: string | undefined;
}

const CloseUpImage = ({
  zoomLevel,
  setZoomLevel,
  currLocation,
  penalty,
  roundId,
}: CloseUpImageProps) => {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [imageLoading, setImageLoading] = useState(true);
  const { showError } = useAlerts();

  // Load image when currLocation or zoomLevel changes
  useEffect(() => {
    if (currLocation && zoomLevel) {
      setImageLoading(true);
      getCloseUpImageUrl(currLocation, zoomLevel).then((url) => {
        setImageUrl(url);
        setImageLoading(true);
      });
    }
  }, [currLocation, zoomLevel]);

  const handleZoomOut = async () => {
    if (!zoomLevel || !currLocation || zoomLevel >= 3) {
      return;
    }

    const realRoundId = (await getCloseUpRoundData()).roundId;
    if (realRoundId !== roundId) {
      showError('Cannot zoom out. This round has ended.');
      return;
    }

    try {
      setImageLoading(true);
      const newZoomLevel = Math.min(zoomLevel + 1, 3);
      await updateUserZoomLevel(newZoomLevel);
      setZoomLevel(newZoomLevel);
      const newImageUrl = await getCloseUpImageUrl(currLocation, newZoomLevel);
      setImageUrl(newImageUrl);
    } catch (error) {
      console.log(error, 'because linter gets mad');
      setImageLoading(false);
    }
  };

  return (
    <View className="bg-gray-800 rounded-3xl shadow-lg w-full mb-6">
      <View className="bg-gray-800 rounded-2xl overflow-hidden relative">
        {imageUrl ? (
          <>
            <Image
              source={{ uri: imageUrl }}
              className="w-full h-80 bg-gray-800"
              resizeMode="cover"
              onLoad={() => setImageLoading(false)}
            />
            {imageLoading && (
              <View className="absolute inset-0 w-full h-80 justify-center items-center">
                <ActivityIndicator size="large" />
              </View>
            )}
          </>
        ) : (
          <View className="w-full h-80 justify-center items-center">
            <ActivityIndicator size="large" />
          </View>
        )}
      </View>
      <View className="mt-4 px-4 pb-4">
        <Text className="text-center text-gray-100 mb-2">
          Unsure? <Text className="font-semibold text-green-500">Zoom out</Text> to reveal a larger
          scene.
        </Text>
        <Text className="text-center text-lg text-gray-200 mb-4">
          Level: <Text className="font-bold text-lg text-green-500">{zoomLevel ?? '--'}</Text>
        </Text>
        <TouchableOpacity
          onPress={handleZoomOut}
          className="flex-row items-center justify-center bg-green-700 rounded-full py-2 px-4"
          style={{ opacity: imageLoading || zoomLevel === 3 ? 0.6 : 1 }}
          disabled={imageLoading || zoomLevel === 3}
        >
          <View className="mr-2">
            <ZoomOut color="#fff" size={20} />
          </View>
          <Text className="text-white font-semibold mr-2">Zoom Out</Text>
          <Text className="text-red-200 font-medium">-{penalty ?? '--'} points</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CloseUpImage;
