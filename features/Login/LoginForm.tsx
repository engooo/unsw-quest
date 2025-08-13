import React from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { VStack } from '@/components/library/ui/vstack';
import { Text } from '@/components/library/ui/text';
import { Input, InputField, InputIcon, InputSlot } from '@/components/library/ui/input';
import { Button, ButtonText } from '@/components/library/ui/button';
import { Pressable } from '@/components/library/ui/pressable';

type LoginFormProps = {
  email: string;
  setEmail: (email: string) => void;
  password: string;
  setPassword: (password: string) => void;
  showPassword: boolean;
  setShowPassword: (show: boolean) => void;
  isLoading: boolean;
  onLogin: () => void;
  onSignUp: () => void;
};

export default function LoginForm({
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  isLoading,
  onLogin,
  onSignUp,
}: LoginFormProps) {
  return (
    <VStack space="md" className="-m-2.5">
      <Text size="sm" className="text-gray-700 font-medium text-left">
        Enter your username and password.
      </Text>

      {/* Email Input */}
      <Input
        variant="outline"
        size="md"
        className="border border-gray-300 rounded-xl bg-white min-h-12 shadow-sm"
      >
        <InputSlot className="pl-3.5">
          <InputIcon as={Mail} className="text-gray-400" />
        </InputSlot>
        <InputField
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          className="text-[15px] text-gray-700 font-normal pl-2"
        />
      </Input>

      {/* Password Input */}
      <Input
        variant="outline"
        size="md"
        className="border border-gray-300 rounded-xl bg-white min-h-12 shadow-sm"
      >
        <InputSlot className="pl-3.5">
          <InputIcon as={Lock} className="text-gray-400" />
        </InputSlot>
        <InputField
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          className="text-[15px] text-gray-700 font-normal pl-2 pr-10"
        />
        <InputSlot className="pr-3.5">
          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <InputIcon as={showPassword ? EyeOff : Eye} className="text-gray-400" />
          </Pressable>
        </InputSlot>
      </Input>

      {/* Login Button */}
      <Button
        size="md"
        variant="solid"
        action="primary"
        onPress={onLogin}
        isDisabled={isLoading}
        className="bg-black rounded-xl mt-2 min-h-12"
      >
        <ButtonText className="text-[16px] font-semibold text-white">
          {isLoading ? 'Logging in...' : 'Login'}
        </ButtonText>
      </Button>

      {/* Sign Up Button */}
      <Button
        size="md"
        variant="outline"
        onPress={onSignUp}
        isDisabled={isLoading}
        className="border border-gray-300 rounded-xl bg-transparent min-h-12 mb-10"
      >
        <ButtonText className="text-[16px] font-semibold text-gray-700">
          Create an account
        </ButtonText>
      </Button>
    </VStack>
  );
}
