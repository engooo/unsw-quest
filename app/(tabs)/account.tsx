import React, { useState } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Pressable } from "@/components/ui/pressable";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { CloseIcon, Icon } from "@/components/ui/icon"
import { Pencil } from "lucide-react-native";
import { Heading } from "@/components/ui/heading"
import { VStack } from "@/components/ui/vstack"
import { HStack } from "@/components/ui/hstack"
import { Ionicons } from "@expo/vector-icons";
import { Image } from "@/components/ui/image";
import * as ImagePicker from "expo-image-picker";
import { User } from "lucide-react-native"
import { ExternalLinkIcon, ChevronDownIcon } from "@/components/ui/icon"
import { Button, ButtonText } from "@/components/ui/button"
import { KeyboardAvoidingView, Platform } from 'react-native';
import {
  Avatar,
  AvatarBadge,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar"
import { Input, InputField } from "@/components/ui/input"
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal"
import {
  Select,
  SelectTrigger,
  SelectInput,
  SelectIcon,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectItem,
} from "@/components/ui/select"


interface AvatarProps {
  imageUrl: string
}

export const AvatarContainer: React.FC<AvatarProps> = ({
  imageUrl,
}) => {
  return (
  <Avatar size='2xl'>
    {imageUrl ? (
      <AvatarImage source={{ uri: imageUrl }} alt="User Avatar"/>
    ) : (
      <Icon as={User} size="lg" className="stroke-white"/>
    )}
  </Avatar>
);
}

const collegeList = [
  "Basser College",
  "Colombo House",
  "Creston College",
  "Fig Tree Hall",
  "Forster College",
  "Goldstein College",
  "International House",
  "New College",
  "New College Postgraduate Village",
  "Philip Baxter College",
  "Shalom College",
  "UNSW Hall",
  "Warrane College"
];

interface EditButtonProps {
  student: PersonalInformation
  setStudent: React.Dispatch<React.SetStateAction<PersonalInformation>>;
}

export const EditButton: React.FC<EditButtonProps> = ({student, setStudent}) => {
   const [showModal, setShowModal] = React.useState(false);
   const [avatarUri, setAvatarUri] = useState<string | null > (null);
   const [newName, setNewName] = useState('');
   const [selectedCollege, setSelectedCollege] = useState('');

   React.useEffect(() => {
     if (showModal) {
       setAvatarUri(student.avatarUrl);
       setNewName(student.name);
       setSelectedCollege(student.college.name);
     }
   }, [showModal, student]);

   const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("You must grant permission to access media library!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'], 
      allowsEditing: true, 
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setAvatarUri(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    setStudent(prev => ({
      ...prev,
      avatarUrl: avatarUri || prev.avatarUrl,
      name: newName || prev.name,
      college: { ...prev.college, name: selectedCollege || prev.college.name },
    }));
    setShowModal(false);
  };

  return (
    <>
      <Box className="w-full items-center p-3 bg-blue-200 rounded-xl">
        <Pressable
          className="w-full items-center"
          onPress={() => {
            setShowModal(true)
          }}
        >
          <HStack space="sm" className="items-center">
            <Icon color="black" as={Pencil} size="sm"/>
            <Text size="md" className="font-bold text-black">
              Edit Profile
            </Text>
          </HStack>
          
        </Pressable> 
      </Box>
      

      {/* Editing Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false)
        }}
      >
        <ModalBackdrop />
          <ModalContent>
            <ModalHeader className="gap-2 items-start">
              <Heading className="text-typography-900">Edit Profile</Heading>
              <ModalCloseButton>
                <Icon as={CloseIcon} className="stroke-background-500" />
              </ModalCloseButton>
            </ModalHeader>

            <ModalBody className="mb-4 pt-4 pb-4">
              
              <VStack space="lg">
                {/* Change Avatar */}
                <VStack space="md">
                  {avatarUri && (
                    <Box className="mt-2 items-center">
                      <Image
                        size="lg"
                        borderRadius={100}
                        className="shadow-sm"
                        source={{ uri: avatarUri}}
                        alt="avatar image"
                      />
                    </Box>
                  )}
                  <Button onPress={pickImage}>
                    <ButtonText>Select New Avatar</ButtonText>
                  </Button>
                </VStack>
                {/* Change Name */}
                <VStack space="xs">
                  <Text className="font-bold">Change Name</Text>
                  <Input>
                    <InputField 
                      type="text" 
                      placeholder="New Name"
                      value={newName}
                      onChangeText={(text) => setNewName(text)}
                    />
                  </Input>
                </VStack>
                {/* Change College */}
                <VStack space="xs">
                  <Text className="font-bold">Change College</Text>
                  <Select
                  onValueChange={(value) => setSelectedCollege(value)}
                  selectedValue={selectedCollege}
                  >
                    <SelectTrigger>
                      <SelectInput placeholder="Select Option" className="flex-1"/>
                      <SelectIcon as={ChevronDownIcon} />
                    </SelectTrigger>
                    <SelectPortal>
                      <SelectBackdrop />
                      <SelectContent>
                        <SelectDragIndicatorWrapper>
                          <SelectDragIndicator />
                        </SelectDragIndicatorWrapper>
                          <SelectItem className='justify-center' label="Select Option" value="Select" isDisabled={true}/>
                        {collegeList.map((college) => (
                          <SelectItem key={college} label={college} value={college} />
                        ))}
                      </SelectContent>
                    </SelectPortal>
                  </Select>
                </VStack>
                

              </VStack>
              
            </ModalBody>
            <ModalFooter>
              <Button
                variant="outline"
                action="secondary"
                onPress={() => {
                  setShowModal(false)
                }}
              >
                <ButtonText>Cancel</ButtonText>
              </Button>
              <Button
                onPress={() => {
                  setShowModal(false)
                  handleSave()
                }}
              >
                <ButtonText>Save Changes</ButtonText>
              </Button>
            </ModalFooter>
          </ModalContent>
        
      </Modal>

    </>

  );
}

interface Reward {
  icon: React.ReactNode | number;
  value: number | string;
}

const RewardCard: React.FC<Reward> = ({ 
  icon, 
  value
}) => (
  <Box className="flex-1 h-32 bg-white rounded-2xl p-4 shadow-sm items-center justify-center">
    <Text className="text-3xl font-bold text-primary-600 dark:text-primary-400">
      {icon}
    </Text>
    <Text className="text-xs text-gray-500 mt-1 text-center">{value}</Text>
  </Box>
);



interface College {
  name: string
  collegeBadge: string
}

interface PersonalInformation {
  avatarUrl: string
  name: string
  college: College
  questPoints: number
  questRewards: Reward[] // must change this to reward object array
};

const fakeStudent: PersonalInformation = {
  avatarUrl: 'data:image/jpeg;base64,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',
  // avatarLUrl: '',
  name: 'Frank Fu',
  college: {name: 'Goldstein College', collegeBadge: '🏛️'},
  questPoints: 1069,
  questRewards: [
  {
      icon: 1,
      value: 'Welcome Reward'
  },
  {
      icon: 2,
      value: 'Destinction Reward'
  },
  {
      icon: 3,
      value: 'Clean Reward'
  },
  {
      icon: 4,
      value: 'QuestMate Reward'
  },
  {
      icon: 5,
      value: 'Random Reward'
  },
  ]
}



export const AccountScreen: React.FC = () => {
  const router = useRouter();

   const [student, setStudent] = React.useState<PersonalInformation>(fakeStudent);

  return (
    <LinearGradient colors={["#FFFFFF", "#FEF9C3"]} style={{ flex: 1 }}>
      <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          <VStack className="px-4 pt-4 pb-20 gap-6 items-center">
            
            {/* Avatar */}
            <AvatarContainer imageUrl={student.avatarUrl}/>

            {/* Name and College Text */}
            <VStack space="lg" className="p-2 gap-2 items-center">
              <Text className="text-3xl font-extrabold">{student.name}</Text>
              <Text className="text-lg font-bold">{student.college.collegeBadge} {student.college.name}</Text>
            </VStack>

            {/* Edit Button */}
            <EditButton student={student} setStudent={setStudent}/>
        
            {/* Quest Card */}
            <VStack className="bg-white rounded-2xl p-4 shadow-sm gap-4">
              {/* Quest Points */}
              <Text className="text-lg font-semibold dark:text-gray-100">Quest Points</Text>
              <HStack space="md" className="items-center">
                <Text size="6xl" className="">{student.questPoints}</Text>
                <Text size="2xl" className="">XP</Text>
              </HStack>

              {/* Quest Rewards */}
              <Text className="text-lg font-semibold dark:text-gray-100">Quest Rewards</Text>
              <HStack className="flex-wrap justify-center" style={{ rowGap: 16, columnGap: 16 }}>
                {student.questRewards.map((reward: Reward, index: number) => (
                  <Box key={index} style={{ width: "45%" }}>
                    <RewardCard key={index} icon={reward.icon} value={reward.value} />
                  </Box>
                ))}
              </HStack>
            </VStack>
            
            {/* Logout Button */}
            <VStack className="w-full bg-white rounded-2xl p-4 shadow-sm gap-4">
              <Text className="text-lg font-extrabold">Account Settings</Text>
              <Pressable
                onPress={() => console.log("Logout pressed")}
                className="bg-red-500 rounded-md px-4 py-2 flex-row items-center justify-center"
              >
                <Icon as={ExternalLinkIcon} size="md" className="text-typography-0 m-2 w-6 h-6"/>
                <Text className="text-xl text-white font-extrabold">Logout</Text>
              </Pressable>
            </VStack>

          </VStack>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default AccountScreen;