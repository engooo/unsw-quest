import React from 'react';
import { Image } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import LoginCharacters from '@/assets/images/login-characters.svg';


export default function LoginHeader() {
    return (
        <>
            {/* Logo Section  */}
            <Box className="items-center">
            <Image
                source={require('@/assets/images/unsw-logo.png')}
                style={{ width: 150, height: 58 }}
                resizeMode="contain"
            />
            </Box>

            {/* Welcome Section  */}
            <VStack space="xs" className="items-center">
            <Heading size="xl" className="text-black text-center font-bold">
                Welcome to UNSW Quest!
            </Heading>
            <Text size="md" className="text-black font-semibold text-center">
                Your College Life —Levelled up!
            </Text>
            <Text size="xs" className="text-gray-600 text-left leading-4" style={{ marginBottom: -10, marginLeft: -10, marginRight: -15 }}>
                Track your academic progress, complete College tasks, and explore campus to earn badges.
                Compete with friends and climb the leaderboard — all while staying on top of your events!
            </Text>
            </VStack>

            {/* Illustration */}
            <Box className="items-center" style={{ zIndex: 1 }}>
            <LoginCharacters className='w-30 h-25' />
            </Box>
        </>
    )
}
