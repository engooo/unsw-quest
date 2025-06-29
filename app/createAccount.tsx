import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, Image, Alert } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/firebaseConfig';
import { useRouter } from 'expo-router';
import {
  Select,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectIcon,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectTrigger
} from '@/components/ui/select';
import { ChevronDownCircleIcon } from 'lucide-react-native';
import { collegeList } from '@/constants/CollegeList';
import { Picker } from '@react-native-picker/picker';


const CreateAccountScreen = () => {
  const router = useRouter();

  const [step, setStep] = useState(1);

  const [email, setEmail] = useState('test');
  const [password, setPassword] = useState('test');
  const [username, setUsername] = useState('test');
  const [college, setCollege] = useState(collegeList[0]);
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const pickImage = async () => {
  };

  const handleNext = () => {
    if (step === 1 && (!email || !password)) {
      return Alert.alert('Please enter email and password');
    }
    if (step === 2 && !username) {
      return Alert.alert('Please enter a username');
    }
    setStep((prev) => prev + 1);
  };

  const handleCreateAccount = async () => {
    try {
      setIsLoading(true);
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      const uid = userCred.user.uid;

      Alert.alert('Account created!');
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Error creating account', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      {step === 1 && (
        <View>
          <Text>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="z1234567@ad.unsw.edu.au"
          />
          <Text>Password</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="Password"
          />
        </View>
      )}

      {step === 2 && (
        <View>
          <Text>Choose a Username</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            placeholder="Your display name"
          />
        </View>
      )}

      {step === 3 && (
        <View>
          <Text>Select your College</Text>
          {/* option 1 ugly as hell */}
          <Picker
            selectedValue={college}
            onValueChange={(itemValue) => setCollege(itemValue)}
          >
            {collegeList.map((c) => (
              <Picker.Item key={c} label={c} value={c} />
            ))}
          </Picker>
          {/* option 2 doesnt work on ios? apparently it needs to be in a modal? */}
          <Select>
            <SelectTrigger>
              <SelectInput />
              <SelectIcon as={ChevronDownCircleIcon} />
            </SelectTrigger>
            <SelectPortal>
              <SelectBackdrop />
              <SelectContent>
                <SelectDragIndicatorWrapper>
                  <SelectDragIndicator />
                </SelectDragIndicatorWrapper>
                {collegeList.map((c) => <SelectItem key={c} label={c} value={c} />)}
              </SelectContent>
            </SelectPortal>
          </Select>
        </View>
      )}

      {step === 4 && (
        <View>
          <Text>Upload a Profile Picture (optional)</Text>
          <TouchableOpacity onPress={pickImage} style={styles.uploadButton}>
            <Text style={{ color: 'white' }}>Pick Image</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={{ marginTop: 20 }}>
        {step < 4 ? (
          <TouchableOpacity onPress={handleNext} style={styles.button}>
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={handleCreateAccount} disabled={isLoading} style={styles.button}>
            <Text style={styles.buttonText}>{isLoading ? 'Creating...' : 'Create Account'}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = {
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  button: {
    backgroundColor: '#000',
    padding: 14,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16
    ,
  },
  uploadButton: {
    backgroundColor: '#555',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
};

export default CreateAccountScreen;