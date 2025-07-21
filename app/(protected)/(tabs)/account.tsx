import React, { useCallback, useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Icon } from "@/components/ui/icon";
import { UserIcon } from "lucide-react-native";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import RewardCard from "@/app/components/RewardCard";
import EditProfileButton from "@/app/components/EditProfileButton";
import { Ionicons } from "@expo/vector-icons";
import { auth } from "@/firebaseConfig";
import {
  Avatar,
  AvatarImage,
} from "@/components/ui/avatar";
import PersonalInformationDetail from "@/app/components/PeronalInformationDetail";
import LogoutButton from "@/app/components/LogoutButton";
import { Badge } from "@/types/Badge";
import { getCurrentUserAvatarUrl, getCurrentUserBadges, getCurrentUserCollege, getCurrentUserEmail, getCurrentUserJoinDate, getCurrentUserName, getCurrentUserPoints } from "@/services/userService";
import { useFocusEffect } from "expo-router";
import { Heading } from "@/components/ui/heading";
import { subscribeToUserAllTimePoints } from "@/services/leaderboardService";

export const AccountScreen: React.FC = () => {
  const [avatarUrl, setAvatarUrl] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [joinDate, setJoinDate] = useState('');
  const [points, setPoints] = useState<number>(0);
  const [badges, setBadges] = useState<Badge[]>([]);

  const refreshUserData = useCallback(async () => {
    try {
      const currentAvatarUrl = await getCurrentUserAvatarUrl() ?? '';
      const clearCacheUrl = currentAvatarUrl
      ? currentAvatarUrl + (currentAvatarUrl.includes('?') ? `&t=${Date.now()}` : `?t=${Date.now()}`)
      : '';

      setAvatarUrl(clearCacheUrl);

      setName(await getCurrentUserName());
      setEmail(await getCurrentUserEmail());
      setCollege(await getCurrentUserCollege());
      setJoinDate(await getCurrentUserJoinDate());
      //setPoints(await getCurrentUserPoints());
      setBadges(await getCurrentUserBadges());
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      refreshUserData();
    }, [refreshUserData])
  );

  useEffect(() => {
  const uid = auth.currentUser?.uid;
  const unsubscribe = subscribeToUserAllTimePoints((points: number) => {
    setPoints(points);
  }, uid);

  return () => unsubscribe();
}, []);

  return (
    <LinearGradient colors={["#FFFFFF", "#FEF9C3"]} style={{ flex: 1 }}>
      <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          <Heading className="p-4">Account</Heading>
          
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
                <EditProfileButton onSave={refreshUserData}/>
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
              </HStack>

              {/* Quest Rewards */}
              <Text className="text-lg font-semibold dark:text-gray-100">Quest Badges</Text>
              <HStack className="flex-wrap justify-center" style={{ rowGap: 16, columnGap: 16 }}>
                {badges.map((badge: Badge, index: number) => (
                  <Box key={index} style={{ width: "45%" }}>
                    <RewardCard key={index} icon={<Ionicons name={"shield"} size={24} color={'gold'} />} name={badge} />
                  </Box>
                ))}
              </HStack>
            </VStack>
            
            <LogoutButton/>

          </VStack>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default AccountScreen;
