import { PageLayout } from '@/components/PageLayout';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable } from 'react-native';
import GameCard from './GameCard';
import { Ionicons } from '@expo/vector-icons';

const GamesHubScreen = () => {
  const router = useRouter();

  const games = [
    {
      title: 'QuestMate',
      description: 'Match a peer from the same college to find and interact with other residents',
      qp: 100,
      image: require('../../../assets/images/unsw_lion_highfive.png'),
      route: '/screens/QuestMate/QuestMateScreen',
      instructions: `Welcome to QuestMate!

Your mission is to find your assigned college mate and complete the challenge together.

Here’s what you need to do:
1. Tap "Take Photo" to launch your camera and snap a photo with your assigned mate.
2. After the photo is taken, you’ll see a preview — make sure you’re both visible!
3. Ask your mate a fun question (e.g. “What’s your go-to late night snack?”) and enter their answer into the provided text box (max 100 characters).
4. Once both the photo and the answer are submitted, your challenge is complete.

Important Rules:
- You must submit both a photo and an answer.
- Only one submission is allowed per challenge.
- Once submitted, the challenge will be locked for the rest of the day.
- You'll receive Quest Points that contribute to both your individual and college leaderboard scores!

Good luck, and have fun connecting with your college community!`,
    },
    {
      title: 'Campus Close-Up',
      description: 'Identify daily UNSW locations from close-up photos',
      qp: 100,
      image: require('../../../assets/images/unsw_main_building.png'),
      route: '/screens/CloseUp/CloseUpScreen',
      instructions: `Welcome to Campus Close-Up!

Each day, you'll be shown a zoomed-in image of a UNSW campus location. Your goal is to guess where it is!

How to Play:
• Tap the “Enlarge” button to view the image more clearly. However, you lose points the more your zoom out.
• Use the “Make Guess” button to enter your answer.

Important Rules:
• Only one image is available each day.
• A new image appears every new day.
• You can only make one guess per day.
• After submitting, a message will confirm your completion and the challenge will be locked for the day.

Think carefully, and good luck exploring the campus!`,
    },
  ];

  return (
    <PageLayout
      title="Minigames"
      headerLeft={
        <Pressable onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </Pressable>
      }
      showScrollView={true}
      showsVerticalScrollIndicator={false}
      contentClassName="gap-2 justify-between px-4 pt-4 mb-2"
    >
      <VStack className="gap-2 ">
        {games.map((game, index) => (
          <GameCard
            key={index}
            title={game.title}
            description={game.description}
            qp={game.qp}
            image={game.image}
            instructions={game.instructions}
            onPress={() => router.push(game.route)}
          />
        ))}
      </VStack>
    </PageLayout>
  );
};

export default GamesHubScreen;
