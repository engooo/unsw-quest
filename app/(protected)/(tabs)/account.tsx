import React, { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Pressable } from "@/components/ui/pressable";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Icon } from "@/components/ui/icon";
import { UserIcon } from "lucide-react-native";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { ExternalLinkIcon } from "@/components/ui/icon";
import { Reward } from "@/types/Reward";
import RewardCard from "@/app/components/RewardCard";
import EditProfileButton from "@/app/components/EditProfileButton";
import { Ionicons } from "@expo/vector-icons";
import {
  Avatar,
  AvatarBadge,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar";
import PersonalInformationDetail from "@/app/components/PeronalInformationDetail";
import { auth, firestore } from "@/firebaseConfig";
import { doc, onSnapshot } from "firebase/firestore";
import { format } from "date-fns";

export const AccountScreen: React.FC = () => {
  //const router = useRouter();

  //const [student, setStudent] = React.useState<User>(exampleUser);
  const [avatarUrl, setAvatarUrl] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [joinDate, setJoinDate] = useState('');
  const [points, setPoints] = useState('');
  const [rewards, setRewards] = useState<Reward[]>([]);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const unsubscribe = onSnapshot(doc(firestore, 'users', user.uid), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();

        setAvatarUrl(data.avatarUrl ?? '');
        setName(data.name ?? '');
        setEmail(data.email ?? '');
        setCollege(data.college ?? '');
        setJoinDate(
          data.join_date.toDate() instanceof Date
          ? format(data.join_date.toDate(), 'dd/MM/yyyy')
          : ''
        );
        setPoints(data.points ?? 0);
        setRewards(data.rewards ?? []);
      }
    });
    return () => unsubscribe();
  })

  return (
    <LinearGradient colors={["#FFFFFF", "#FEF9C3"]} style={{ flex: 1 }}>
      <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
        {/* <Box className="border-b border-gray-300 px-5 pb-4 w-full bg-white">
          <Text size='2xl' className="text-typography-900 font-extrabold">Account</Text>
        </Box> */}
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          <VStack className="px-4 pt-4 pb-20 gap-6 items-center">

            {/* Avatar */}
            <Avatar size='2xl'>
              {avatarUrl ? (
                <AvatarImage 
                  source={{ uri: avatarUrl }} 
                  alt="User Avatar" 
                />
              ) : (
                <Ionicons name="person-outline" size={35} color={'white'} />
              )}
            </Avatar>
            
            {/* Name */}
            <Text className="text-3xl text-typography-900 font-bold">{name}</Text>

            {/* Personal Information */}
            <Box className="w-full bg-white rounded-lg p-4 shadow-sm gap-4">
              <HStack space="sm" className="justify-between">
                <HStack space="sm" className="items-center">
                  <Icon as={UserIcon} size="lg" className="black"/>
                <Text className="text-xl text-typography-900 font-extrabold dark:text-gray-100">Personal Information</Text>
                </HStack>
                {/* Edit Button */}
                <EditProfileButton/>
              </HStack>

              <VStack space="sm">
                <PersonalInformationDetail icon='UserIcon' text={name} detail="Name"/>
                <PersonalInformationDetail icon='MailIcon' text={email} detail="Email"/>
                <PersonalInformationDetail icon='MapPin' text={college} detail="College"/>
                <PersonalInformationDetail icon='Calendar' text={joinDate} detail="Member Since"/>
              </VStack>
            </Box>
        
            {/* Quest Card */}
            <VStack className="w-full bg-white rounded-lg p-4 shadow-sm gap-4">
              {/* Quest Points */}
              <Text className="text-lg font-semibold dark:text-gray-100">Quest Points</Text>
              <HStack space="md" className="items-center">
                <Text size="6xl" className="">{points}</Text>
                <Text size="2xl" className="">XP</Text>
              </HStack>

              {/* Quest Rewards */}
              <Text className="text-lg font-semibold dark:text-gray-100">Quest Rewards</Text>
              <HStack className="flex-wrap justify-center" style={{ rowGap: 16, columnGap: 16 }}>
                {rewards.map((reward: Reward, index: number) => (
                  <Box key={index} style={{ width: "45%" }}>
                    <RewardCard key={index} icon={reward.icon} value={reward.value} />
                  </Box>
                ))}
              </HStack>
            </VStack>
            
            {/* Logout Button */}
            <Box className="w-full bg-white rounded-xl p-4 shadow-sm gap-4">
              <Text className="text-lg font-extrabold">Account Settings</Text>
              <Pressable
                onPress={() => console.log("Logout pressed")}
                className="bg-blue-500 rounded-md px-4 py-2 flex-row items-center justify-center"
              >
                <Icon as={ExternalLinkIcon} size="md" color="white" className="text-typography-0 m-2 w-6 h-6"/>
                <Text className="text-xl text-white font-extrabold">Logout</Text>
              </Pressable>
            </Box>

          </VStack>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default AccountScreen;
