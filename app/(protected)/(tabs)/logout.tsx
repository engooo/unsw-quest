import { useAuth } from "../../../contexts/authContext";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from 'react-native'

export default function LogOut() {
  const router = useRouter();
  const { logOut } = useAuth();

  return (
    <View className="justify-center flex-1 p-4">
      <TouchableOpacity
        onPress={() => {
          router.back();
        }}
      />
      <TouchableOpacity  onPress={logOut} >
        <Text className="text-blue-500">Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}