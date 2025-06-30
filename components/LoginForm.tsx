import React from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { Button, ButtonText } from '@/components/ui/button';
import { Pressable } from '@/components/ui/pressable';


type LoginFormProps = {
    email: string;
    setEmail: (email: string) => void;
    password: string;
    setPassword: (password: string) => void;
    showPassword: boolean;
    setShowPassword: (show: boolean) => void;
    isLoading: boolean;
    onLogin: () => void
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
        <VStack space="md" style={{ margin: -10 }}>
            <Text size="sm" className="text-gray-700 font-medium text-left">
              Enter your zID and zPassword
            </Text>

            {/* Email Input */}
            <Input
              variant="outline"
              size="md"
              style={{
                borderColor: '#d1d5db',
                borderWidth: 1,
                borderRadius: 12,
                backgroundColor: '#ffffff',
                minHeight: 48,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 2,
                elevation: 1,
              }}
            >
              <InputSlot style={{ paddingLeft: 14 }}>
                <InputIcon as={Mail} style={{ color: '#9ca3af' }} />
              </InputSlot>
              <InputField
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={{
                  fontSize: 15,
                  color: '#374151',
                  paddingLeft: 10,
                  fontWeight: '400'
                }}
              />
            </Input>

            {/* Password Input */}
            <Input
              variant="outline"
              size="md"
              style={{
                borderColor: '#d1d5db',
                borderWidth: 1,
                borderRadius: 12,
                backgroundColor: '#ffffff',
                minHeight: 48,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.05,
                shadowRadius: 2,
                elevation: 1,
              }}
            >
              <InputSlot style={{ paddingLeft: 14 }}>
                <InputIcon as={Lock} style={{ color: '#9ca3af' }} />
              </InputSlot>
              <InputField
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                style={{
                  fontSize: 15,
                  color: '#374151',
                  paddingLeft: 10,
                  paddingRight: 40,
                  fontWeight: '400'
                }}
              />
              <InputSlot style={{ paddingRight: 14 }}>
                <Pressable onPress={() => setShowPassword(!showPassword)}>
                  <InputIcon 
                    as={showPassword ? EyeOff : Eye} 
                    style={{ color: '#9ca3af' }} 
                  />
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
              style={{
                backgroundColor: '#000000',
                borderRadius: 12,
                marginTop: 8,
                minHeight: 48,
              }}
            >
              <ButtonText style={{ fontSize: 16, fontWeight: '600', color: 'white' }}>
                {isLoading ? 'Logging in...' : 'Login'}
              </ButtonText>
            </Button>

            {/* Sign Up Button */}
            <Button
                size="md"
                variant="outline"
                onPress={onSignUp}
                isDisabled={isLoading}
                style={{
                    borderColor: '#d1d5db',
                    borderWidth: 1,
                    borderRadius: 12,
                    backgroundColor: 'transparent',
                    minHeight: 48,
                    marginBottom: 42
                }}
                >
                <ButtonText style={{ fontSize: 16, fontWeight: '600', color: '#374151' }}>
                    {'Create an account'}
                </ButtonText>
            </Button>
          </VStack>
    )
    
}