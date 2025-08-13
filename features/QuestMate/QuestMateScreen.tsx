import React, { useEffect, useState, useCallback } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';

import QuestMateHeader from './QuestMateHeader';
import QuestMateProfileCard from './QuestMateProfileCard';
import QuestMatePhotoChallenge from './QuestMatePhotoChallenge';
import QuestMateFactChallenge from './QuestMateFactChallenge';
import QuestMateSubmit from './QuestMateSubmit';
import QuestMateOptIn from './QuestMateOptIn';
import QuestMateComplete from './QuestMateComplete';
import QuestMateLoading from './QuestMateLoading';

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
  uploadQuestmatePhoto,
} from '@/services/questMateService';
import { addCurrentUserPoints } from '@/services/userService';
import { PointActivity } from '@/constants/pointActivity';
import { QuestMateProfile } from '@/types/QuestMateProfile';

const QuestMateScreen = () => {
  const router = useRouter();

  // Screen / flow state
  const [isLoading, setIsLoading] = useState(true);
  const [challengeCompleted, setChallengeCompleted] = useState(false);
  const [showOptIn, setShowOptIn] = useState(true);
  const [hasMate, setHasMate] = useState<boolean>(false);
  const [hasDeclined, setHasDeclined] = useState(false);

  // Profile card state
  const [mateData, setMateData] = useState<QuestMateProfile>({
    name: null,
    avatarUrl: null,
    college: null,
  });

  // Fact challenge state
  const [question, setQuestion] = useState<string | null>(null);
  const [answer, setAnswer] = useState<string>('');
  const [hasSubmittedFact, setHasSubmittedFact] = useState<boolean>(false);
  const [noAnswer, setNoAnswer] = useState<boolean>(false);
  const [isFactAnswered, setIsFactAnswered] = useState(false);

  // Photo challenge state
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoTaken, setPhotoTaken] = useState<boolean>(false);

  // Effects: initial flow load
  useEffect(() => {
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

    fetchOnMount();
  }, []);

  // Effects: load mate/profile + daily submissions when we have a mate
  useEffect(() => {
    const fetchMateData = async () => {
      const partnerId = await getQuestMate();
      if (partnerId) {
        const mateDoc = await getUserData(partnerId);
        const mappedMateData: QuestMateProfile = {
          name: mateDoc.name ?? '',
          avatarUrl: mateDoc.avatarUrl ?? '',
          college: mateDoc.college ?? '',
        };
        setMateData(mappedMateData);
      }
    };

    const fetchPhotoSubmissionData = async () => {
      try {
        const hasTakenPhoto = await hasPhotoTakenToday();
        setPhotoTaken(hasTakenPhoto);
        if (hasTakenPhoto) {
          const photoUri = await fetchPhotoTaken();
          if (photoUri) setPhoto(photoUri);
          setPhotoTaken(true);
        }
      } catch (error) {
        console.error('Error checking if photo taken today:', error);
      }
    };

    const fetchFunFactData = async () => {
      // prior answer
      try {
        const existingAnswer = await fetchFunFactAnswer();
        if (existingAnswer) {
          setHasSubmittedFact(true);
          setAnswer(existingAnswer);
        } else {
          setHasSubmittedFact(false);
          setAnswer('');
        }
      } catch (error) {
        console.error('Error checking if answered today:', error);
        setHasSubmittedFact(false);
        setAnswer('');
      }

      // last question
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
    };

    const fetchAll = async () => {
      const partnerId = await getQuestMate();
      if (partnerId) {
        await fetchPhotoSubmissionData();
        await fetchFunFactData();
        await fetchMateData();
      }
    };

    fetchAll();
  }, [hasMate]);

  // Handlers
  const handlePhotoSubmission = useCallback(async (uri: string | null) => {
    if (uri) {
      setPhotoTaken(true);
      const uploadedPhotoUrl = await uploadQuestmatePhoto(uri);
      setPhoto(uploadedPhotoUrl);
    }
  }, []);

  const handleFactSubmission = useCallback((val: string) => {
    setIsFactAnswered(val.length > 0);

    if (val.trim().length > 0) {
      setHasSubmittedFact(true);
      saveFunFactAnswer(val);
    } else {
      setNoAnswer(true);
    }

    // keep local input in sync
    setAnswer(val);
  }, []);

  const handleChallengeSubmit = useCallback(async () => {
    await markChallengeComplete();
    await addCurrentUserPoints(100, PointActivity.QuestMate);
    setChallengeCompleted(true);
  }, []);

  const handleOptInComplete = useCallback(async () => {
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
  }, []);

  const handleDecline = useCallback(() => {
    setHasDeclined(true);
    setShowOptIn(false);
    router.back();
  }, [router]);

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
        ) : showOptIn ? (
          <QuestMateOptIn
            isOpen={showOptIn}
            onClose={handleDecline}
            onConfirm={handleOptInComplete}
          />
        ) : !hasDeclined ? (
          <>
            <QuestMateHeader />
            <View className="gap-6 pb-32">
              <QuestMateProfileCard mateData={mateData} />
              <QuestMatePhotoChallenge
                onPhotoSubmission={handlePhotoSubmission}
                takenPhoto={photoTaken}
                photoUri={photo}
              />
              <QuestMateFactChallenge
                onSubmitFact={handleFactSubmission}
                fetchedQuestion={question}
                fetchedAnswer={answer}
                fetchedSubmissionState={hasSubmittedFact}
                fetchedAnswerState={noAnswer}
              />
              <QuestMateSubmit
                hasPhotoTaken={photoTaken}
                hasAnswer={isFactAnswered}
                onSubmitChallenge={handleChallengeSubmit}
              />
            </View>
          </>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default QuestMateScreen;
