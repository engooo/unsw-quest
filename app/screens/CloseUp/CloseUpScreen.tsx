import { Text } from "@/components/ui/text";
import { ScrollView } from "react-native"
import CloseUpHeader from "./components/CloseUpHeader";

const CloseUpScreen = () => {
    return (
        <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            className="flex-1 bg-green-800 pt-12 px-5"
        >
            <CloseUpHeader />
        </ScrollView>
    )
}

export default CloseUpScreen;