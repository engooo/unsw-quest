import { View, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { QuestMateHeader } from "./components/QuestMateHeader";
import { QuestMateProfileCard } from "./components/QuestMateProfileCard";
import { QuestMatePhotoChallenge } from "./components/QuestMatePhotoChallenge";
import { QuestMateFactChallenge } from "./components/QuestMateFactChallenge";
import { QuestMateSubmit } from "./components/QuestMateSubmit";


const QuestMatePreview = () => {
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
        <QuestMateHeader/>
        <View className="gap-6 pb-32">
          <QuestMateProfileCard />
          <QuestMatePhotoChallenge/>
          <QuestMateFactChallenge />
          <QuestMateSubmit /> 
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
    
  );
};

export default QuestMatePreview;
