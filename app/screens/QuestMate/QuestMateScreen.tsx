import React, { useEffect, useState } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import QuestMateHeader from './components/QuestMateHeader';
import QuestMateProfileCard from './components/QuestMateProfileCard';
import QuestMatePhotoChallenge from './components/QuestMatePhotoChallenge';
import QuestMateFactChallenge from './components/QuestMateFactChallenge';
import QuestMateSubmit from './components/QuestMateSubmit';
import QuestMateOptIn from './components/QuestMateOptIn';
import QuestMateComplete from './components/QuestMateComplete';
import QuestMateLoading from './components/QuestMateLoading';
import {
  hasCompletedChallenge,
  hasOptedInForWeek,
  optInForWeek,
  tryMatchQuestMate,
  markChallengeComplete,
  getQuestMate,
  hasPhotoTakenToday,
  fetchPhotoTaken,
  fetchFunFactAnswer,
  fetchRandomQuestion,
  saveFunFactAnswer,
  getUserData,
  uploadQuestmatePhoto
} from '@/services/questMateService';
import { addCurrentUserPoints } from '@/services/userService';
import { useRouter } from 'expo-router';
import { PointActivity } from '@/constants/pointActivity';

const QuestMateScreen = () => {
  const [isFactAnswered, setIsFactAnswered] = useState(false);
  const [showOptIn, setShowOptIn] = useState(true);
  const [hasDeclined, setHasDeclined] = useState(false);
  const [challengeCompleted, setChallengeCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [question, setQuestion] = useState<string | null>(null);
  const [answer, setAnswer] = useState<string>('');
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [noAnswer, setNoAnswer] = useState<boolean>(false);

  const [mateData, setMateData] = useState<any>(null);

  const [photo, setPhoto] = useState<string | null>(null);
  const [photoTaken, setPhotoTaken] = useState<boolean>(false);

  const [hasMate, setHasMate] = useState<boolean>(false);
  const router = useRouter();

  const handlePhotoSubmission = async (uri: string | null) => {
    if (uri) {
      setPhotoTaken(true);
      const uploadedPhotoUrl = await uploadQuestmatePhoto(uri);
      setPhoto(uploadedPhotoUrl);
    }
  };

  const handleFactSubmission = (answer: string) => {
    setIsFactAnswered(answer.length > 0);
    
    if (answer.trim().length > 0) {
      setHasSubmitted(true);
      saveFunFactAnswer(answer);
    } else {
      setNoAnswer(true);
    }
    
  };

  const handleChallengeSubmit = async () => {
    await markChallengeComplete();
    await addCurrentUserPoints(100, PointActivity.QuestMate);
    setChallengeCompleted(true);
  };

  const handleOptInComplete = async () => {
    await optInForWeek();
    await tryMatchQuestMate();

    const questMate = await getQuestMate();

    if (!questMate) {
      setIsLoading(true); // show loading while waiting for match
    } else {
      setIsLoading(false); // immediately found a match
      setHasMate(true);
    }

    setShowOptIn(false);
  };

  const handleDecline = () => {
    setHasDeclined(true);
    setShowOptIn(false);
    router.back();
  };
  
  useEffect(() => {
    // Check if the user has opted in or completed for the QuestMate challenge
    const fetchOnMount = async () => {
      const optInStatus = await hasOptedInForWeek();
      const completedStatus = await hasCompletedChallenge();
      setChallengeCompleted(completedStatus);
      setShowOptIn(!optInStatus);

      if (optInStatus) {
        const questMate = await getQuestMate();
        if (!questMate) {
          setIsLoading(true); // still waiting for a match
        } else {
          setIsLoading(false); // match found
        }
      } else {
        setIsLoading(false); // no loading needed if showing opt-in screen
      }
    };
    fetchOnMount()
  }, []);

  useEffect(() => {
    const fetchMateData = async () => {
      const partnerId = await getQuestMate();

      if (partnerId) {
        const mateData = await getUserData(partnerId)
        setMateData(mateData);
      }
    };
    
    const fetchPhotoSubmissionData = async () => {
      // Check if the user has taken photo today
      try {
        const hasTakenPhoto = await hasPhotoTakenToday();
        setPhotoTaken(hasTakenPhoto);
        if (hasTakenPhoto) {
          const photoUri = await fetchPhotoTaken();
          if (photoUri) {
            setPhoto(photoUri);
          }
          setPhotoTaken(true);
        }
      } catch (error) {
        console.error('Error checking if photo taken today:', error);
      }
    };
    
    const fetchFunFactData = async () => {
      // Check if the user has answered today
      try {
        const answer = await fetchFunFactAnswer();
        if (answer) {
          setHasSubmitted(true);
          setAnswer(answer)
        } else {
          setHasSubmitted(false)
          setAnswer('')
        }
      } catch (error) {
        console.error('Error checking if answered today:', error);
        setHasSubmitted(false);
        setAnswer('');
      }

      // Fetch the last question generated for the user
      try {
        const lastQuestionData = await fetchRandomQuestion();
        if (lastQuestionData) {
          setQuestion(lastQuestionData);
        } else {
          setQuestion('No question available.');
        }
      } catch (error) {
        console.error('Error fetching last question:', error);
        setQuestion('Error fetching last question.');
      }
    }

    const fetchAll = async () => {
      const hasMate = await getQuestMate();
      if (hasMate) {
        await fetchPhotoSubmissionData();
        await fetchFunFactData();
        await fetchMateData();
      }
        console.log('QuestMate data fetched successfully');
    };
    
    fetchAll();
  }, [hasMate]);

  if (isLoading) {
    return <QuestMateLoading />;
  }

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-purple-700 pt-12 px-5"
      >
        {challengeCompleted ? (
          <QuestMateComplete />
        ) : (
          <>
            {showOptIn ? (
              <QuestMateOptIn
                isOpen={showOptIn}
                onClose={() => handleDecline()}
                onConfirm={() => handleOptInComplete()}
              />
            ) : (
              !hasDeclined && (
                <>
                  <QuestMateHeader />
                  <View className="gap-6 pb-32">
                    <QuestMateProfileCard mateData={mateData}/>
                    <QuestMatePhotoChallenge
                      onPhotoSubmission={(uri) => handlePhotoSubmission(uri)}
                      takenPhoto={photoTaken}
                      photoUri={photo}
                    />
                    <QuestMateFactChallenge
                      onSubmitFact={(answer) => handleFactSubmission(answer)}
                      fetchedQuestion={question}
                      fetchedAnswer={answer}
                      fetchedSubmissionState={hasSubmitted}
                      fetchedAnswerState={noAnswer}
                    />
                    <QuestMateSubmit
                      hasPhotoTaken={photoTaken}
                      hasAnswer={isFactAnswered}
                      onSubmitChallenge={handleChallengeSubmit}
                    />
                  </View>
                </>
              )
            )}
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default QuestMateScreen;
