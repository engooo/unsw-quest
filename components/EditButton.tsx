import React, { useState } from "react";
import { Pressable } from "@/components/ui/pressable";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { CloseIcon, Icon } from "@/components/ui/icon"
import { Pencil} from "lucide-react-native";
import { Heading } from "@/components/ui/heading"
import { VStack } from "@/components/ui/vstack"
import { HStack } from "@/components/ui/hstack"
import { Image } from "@/components/ui/image";
import * as ImagePicker from "expo-image-picker";
import { ChevronDownIcon } from "@/components/ui/icon";
import { Button, ButtonText } from "@/components/ui/button";
import { KeyboardAvoidingView, Platform } from 'react-native';
import { Input, InputField } from "@/components/ui/input";
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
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
} from "@/components/ui/select";
import { User } from "@/types/User";
import { collegeList } from "@/constants/CollegeList";


interface EditProfileButtonProps {
  student: User
  setStudent: React.Dispatch<React.SetStateAction<User>>;
}

export const EditProfileButton: React.FC<EditProfileButtonProps> = ({student, setStudent}) => {
   const [showModal, setShowModal] = React.useState(false);
   const [avatar, setAvatar] = useState<string | null > (null);
   const [newName, setNewName] = useState('');
   const [selectedCollege, setSelectedCollege] = useState('');

   React.useEffect(() => {
     if (showModal) {
       setAvatar(student.avatar);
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
      setAvatar(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    setStudent(prev => ({
      ...prev,
      avatar: avatar || prev.avatar,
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
                  {avatar && (
                    <Box className="mt-2 items-center">
                      <Image
                        size="lg"
                        borderRadius={100}
                        className="shadow-sm"
                        source={{ uri: avatar}}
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