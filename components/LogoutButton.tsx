import { View, Text } from 'react-native';
import { useState } from 'react';
import { useAuth } from '@/contexts/authContext';
import LogoutModal from '@/features/Account/LogoutModal';
import { Pressable } from '@/components/library/ui/pressable';
import { Box } from '@/components/library/ui/box';
import { Icon, ExternalLinkIcon } from '@/components/library/ui/icon';

const LogoutButton = () => {
  const { logOut } = useAuth();
  const [showModal, setShowModal] = useState(false);

  const handleConfirmLogout = async () => {
    setShowModal(false);
    await logOut();
  };

  return (
    <View className="justify-center w-full flex-1">
      {/* Logout Button */}
      <Box className="w-full bg-white rounded-lg p-4 shadow-sm gap-4">
        <Text className="text-lg font-extrabold">Account Settings</Text>
        <Pressable
          onPress={() => setShowModal(true)}
          className="bg-red-500 rounded-md px-4 py-2 flex-row items-center justify-center"
        >
          <Icon
            as={ExternalLinkIcon}
            size="md"
            color="white"
            className="text-typography-0 m-2 w-6 h-6"
          />
          <Text className="text-xl text-white font-extrabold">Logout</Text>
        </Pressable>
      </Box>

      <LogoutModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmLogout}
      />
    </View>
  );
};

export default LogoutButton;
