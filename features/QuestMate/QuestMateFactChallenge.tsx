import { View, Text } from 'react-native';
import { Button } from '@/components/library/ui/button';
import { Input, InputField } from '@/components/library/ui/input';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';

type QuestMateFactChallengeProps = {
  onSubmitFact: (answer: string) => void;
  fetchedQuestion?: string | null;
  fetchedAnswer?: string;
  fetchedSubmissionState?: boolean;
  fetchedAnswerState?: boolean;
};

const QuestMateFactChallenge = ({
  onSubmitFact,
  fetchedQuestion = null,
  fetchedAnswer = '',
  fetchedSubmissionState = false,
  fetchedAnswerState = false,
}: QuestMateFactChallengeProps) => {
  const [answer, setAnswer] = useState<string>(fetchedAnswer);
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(fetchedSubmissionState);
  const [noAnswer, setNoAnswer] = useState<boolean>(fetchedAnswerState);

  useEffect(() => {
    setHasSubmitted(fetchedSubmissionState);
  }, [fetchedSubmissionState]);

  useEffect(() => {
    setNoAnswer(fetchedAnswerState);
  }, [fetchedAnswerState]);

  useEffect(() => {
    if (fetchedAnswer) {
      setAnswer(fetchedAnswer);
    }
  }, [fetchedAnswer]);

  const handleSubmit = async () => {
    onSubmitFact(answer);
  };

  return (
    <>
      <View className="bg-white/15 rounded-3xl p-5 border border-white/20">
        <View className="flex-row items-center gap-2 mb-4">
          <Ionicons name="chatbubbles-outline" size={24} color="white" />
          <Text className="text-white text-lg font-bold">Fun Fact Question</Text>
        </View>
        <Text className="text-white opacity-90 mb-3">Ask your QuestMate:</Text>
        <Text className="text-white italic text-lg font-semibold mb-3">
          {fetchedQuestion ?? 'Loading...'}
        </Text>
        <Input isDisabled={hasSubmitted} className="bg-white/10 rounded-2xl border border-white/20">
          <InputField
            placeholder="Type their response here..."
            value={answer}
            onChangeText={setAnswer}
            maxLength={150}
            className="text-white text-sm font-normal pl-3 placeholder:text-white/60"
          />
        </Input>

        <Text className="text-white text-right text-sm opacity-60">
          {answer.length}/150 characters
        </Text>
        {answer.trim().length > 0 && hasSubmitted ? (
          <View className="bg-green-500/20 rounded-2xl p-4 border border-green-400/30">
            <Text className="text-white text-center text-lg font-semibold">
              Purrrtastic answer!
            </Text>
            <Text className="text-white text-center text-sm mt-1">
              🦁 Clancy is super impressed!
            </Text>
          </View>
        ) : noAnswer ? (
          <View>
            <View className="bg-red-500/20 rounded-2xl p-4 border border-red-400/30 mb-4">
              <Text className="text-white text-center text-lg font-semibold">
                Oops! No answer yet.
              </Text>
              <Text className="text-white text-center text-sm mt-1">
                🦁 Clancy is waiting for your response!
              </Text>
            </View>

            <Button
              onPress={() => handleSubmit()}
              className="flex-row items-center justify-center w-full bg-white text-purple-600 font-bold h-14 text-lg rounded-2xl shadow-lg disabled:bg-gray-400 disabled:text-gray-600"
            >
              <Text className="text-purple-600 font-bold">Submit Answer</Text>
            </Button>
          </View>
        ) : (
          <Button
            onPress={() => handleSubmit()}
            className="flex-row items-center justify-center w-full bg-white text-purple-600 font-bold h-14 text-lg rounded-2xl shadow-lg disabled:bg-gray-400 disabled:text-gray-600"
          >
            <Text className="text-purple-600 font-bold">Submit Answer</Text>
          </Button>
        )}
      </View>
    </>
  );
};

export default QuestMateFactChallenge;
