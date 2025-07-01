import React, { useEffect, useState } from "react";
import { Text } from "@/components/ui/text";
import { CloseIcon, Icon } from "@/components/ui/icon"
import { SquarePen} from "lucide-react-native";
import { Heading } from "@/components/ui/heading"
import { VStack } from "@/components/ui/vstack"
import { ChevronDownIcon } from "@/components/ui/icon";
import { Button, ButtonText, ButtonIcon } from "@/components/ui/button";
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
import { collegeList } from "@/constants/CollegeList";
import { auth, firestore } from "@/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { setCurrentUserCollege, setCurrentUserName } from "@/services/userService";
import UploadAvatarButton from "./UploadAvatarButton";

const EditProfileButton: React.FC = () => {
   const [showModal, setShowModal] = React.useState(false);
   const [newName, setNewName] = useState('');
   const [selectedCollege, setSelectedCollege] = useState('');

   useEffect(() => {
    const loadCurrentUserData = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const docRef = doc(firestore, 'users', user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setNewName(data.name || '');
        setSelectedCollege(data.college || '');
      }
    };
    if (showModal) loadCurrentUserData();
   }, [showModal]);

  const handleSave = async () => {
    try {
      if (newName.trim()) await setCurrentUserName(newName);
      if(selectedCollege.trim()) await setCurrentUserCollege(selectedCollege);

      setShowModal(false);
    } catch (error) {
      console.error("Failed to save user data:", error);
    }
  };

  return (
    <>
      {/* Edit Button */}
      <Button
        className="rounded-md items-center"
        size="xs"
        variant="outline"
        onPress={() => {
          setShowModal(true)
        }}
      >
        <ButtonIcon as={SquarePen} size="sm" color="black"/>
        <ButtonText size='md' className="text-black">Edit</ButtonText>
      </Button> 
      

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
                <UploadAvatarButton 
                  label="Select New Avatar"
                />
            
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

export default EditProfileButton;