import React, { useEffect, useState } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import QuestMateHeader from "./components/QuestMateHeader";
import QuestMateProfileCard from "./components/QuestMateProfileCard";
import QuestMatePhotoChallenge from "./components/QuestMatePhotoChallenge";
import QuestMateFactChallenge from "./components/QuestMateFactChallenge";
import QuestMateSubmit from "./components/QuestMateSubmit";
import QuestMateOptIn from './components/QuestMateOptIn';
import QuestMateComplete from './components/QuestMateComplete';
import QuestMateLoading from './components/QuestMateLoading';
import { hasCompletedChallenge, 
  hasOptedInForWeek, 
  optInForWeek, 
  tryMatchQuestMate, 
  markChallengeComplete, 
  addQuestMatePoints,
  getQuestMate
} from '@/services/questMateService'; 
import { getUserId } from '@/services/userService';
import { useRouter } from 'expo-router';


const QuestMateScreen = () => {
  const [isPhotoTaken, setIsPhotoTaken] = useState(false);
  const [isFactAnswered, setIsFactAnswered] = useState(false);
  const [showOptIn, setShowOptIn] = useState(true);
  const [hasDeclined, setHasDeclined] = useState(false);
  const [userId, setUserId] = useState('')
  const [challengeCompleted, setChallengeCompleted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  const handlePhotoSubmission = (uri: string | null) => {
    if (uri) {
      setIsPhotoTaken(true);
    } 
  }

  const handleFactSubmission = (answer: string) => {
    setIsFactAnswered(answer.length > 0);
  }

  
  const handleChallengeSubmit = async () => {
    await markChallengeComplete(userId);
    await addQuestMatePoints(100)
    setChallengeCompleted(true); 
  };

  const handleOptInComplete = async () => {
    const userId = await getUserId();
    await optInForWeek(userId);
    await tryMatchQuestMate(userId);
    setShowOptIn(false);
  }

  const handleDecline = () => {
    setHasDeclined(true);
    setShowOptIn(false);
    router.back();
  }
  
  useEffect(() => {
    const fetchOptInAndCompleteStatus = async () => {
      const id = await getUserId();
      setUserId(id)
      const optInStatus = await hasOptedInForWeek(id)
      if (optInStatus) {
        setShowOptIn(false);
      }
      const completedStatus = await hasCompletedChallenge(id)
      setChallengeCompleted(completedStatus)
      const questMate = await getQuestMate(id);
      setIsLoading(false);
      if (!questMate) {
        setIsLoading(true)
      }
    }
    
    fetchOptInAndCompleteStatus();
  }, [])

  if (isLoading) {
    return (
      <QuestMateLoading/>
    )
  }
  
  return (
    
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-purple-700 pt-12 px-5"
      >
        {challengeCompleted ? (
          <QuestMateComplete/>
        ) : (
          <>
            {showOptIn ? (
              <QuestMateOptIn
                isOpen={showOptIn}
                onClose={() => handleDecline()}
                onConfirm={() => handleOptInComplete()}  
              />
            ) : !hasDeclined && (
              <>
                <QuestMateHeader/>
                <View className="gap-6 pb-32">
                  <QuestMateProfileCard />
                  <QuestMatePhotoChallenge
                    onPhotoSubmission={(uri) => handlePhotoSubmission(uri)}
                  />
                  <QuestMateFactChallenge 
                    onSubmitFact={(answer) => handleFactSubmission(answer)}
                  />
                  <QuestMateSubmit 
                    hasPhotoTaken={isPhotoTaken}
                    hasAnswer={isFactAnswered}
                    onSubmitChallenge={handleChallengeSubmit}/>
                </View>
              </>
            )}
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
    
  );
};

export default QuestMateScreen;
