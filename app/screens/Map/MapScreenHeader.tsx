import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { router } from "expo-router";
import { ArrowLeft, Info } from "lucide-react-native";
import { TouchableOpacity, View } from "react-native";

interface MapScreenHeaderProps {
  setShowInfoModal: (show: boolean) => void;
}

const MapScreenHeader = ({ setShowInfoModal }: MapScreenHeaderProps) => {
  return (
    <View className="flex-row items-center justify-between p-4 bg-white">
      <TouchableOpacity
        onPress={() => router.back()}
        className="w-10 h-10 items-center justify-center"
      >
        <ArrowLeft size={24} color="#374151" />
      </TouchableOpacity>
      <View className="flex-1 items-center">
        <Heading className="text-2xl font-bold text-gray-800">
          Journey Map
        </Heading>
        <Text className="text-sm text-gray-600 mt-1">
          Explore UNSW Campus
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => setShowInfoModal(true)}
        className="w-10 h-10 rounded-full items-center justify-center"
      >
        <Info size={30} color="#3b82f6" />
      </TouchableOpacity>
    </View>
  );
}

export default MapScreenHeader;