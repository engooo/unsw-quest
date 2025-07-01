import React, { useEffect, useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, Alert } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/firebaseConfig';
import { useRouter } from 'expo-router';
import { collegeList } from '@/constants/CollegeList';
import { exampleUser, User } from '@/types/User';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input, InputField } from '@/components/ui/input';
import { VStack } from '@/components/ui/vstack';
import { Box } from '@/components/ui/box';
import { HStack } from '@/components/ui/hstack';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const db = getFirestore();

const CreateAccountScreen = () => {
  const router = useRouter();

  const [step, setStep] = useState(1);

  const [zid, setZid] = useState('z1234567');
  const [zidError, setZidError] = useState('');

  const [email, setEmail] = useState('')

  const [password1, setPassword1] = useState('aaaaaaB1');
  const [password2, setPassword2] = useState('aaaaaaB1');
  const [passwordError, setPasswordError] = useState('')

  const [username, setUsername] = useState('tempUser');
  const [usernameError, setUsernameError] = useState('');

  const [college, setCollege] = useState('');
  const [collegeError, setCollegeError] = useState('')

  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!password1) {
      setPasswordError("^ Password cannot be empty")
    } else if (password1.length < 6) {
      setPasswordError("^ Password must be at least 6 characters")
    } else if (!password1.match('[a-z]')) {
      setPasswordError("^ Password must have at least 1 lowercase letter")
    } else if (!password1.match('[A-Z]')) {
      setPasswordError("^ Password must have at least 1 uppercase letter")
    } else if (!password1.match('[0-9]')) {
      setPasswordError("^ Password must have at least 1 number")
    } else if (password1 !== password2) {
      setPasswordError("^ Passwords must match")
    } else {
      setPasswordError('')
    }
  }, [password1, password2])

  useEffect(() => {
    setZid(zid)
    setZidError(getZidError(zid))
    setEmail(emailFromZid(zid))
  }, [zid])

  useEffect(() => {
    if (!username) {
      setUsernameError("^ Username cannot be empty")
    } else {
      setUsernameError('')
    }
  }, [username])

  useEffect(() => {
    if (!collegeList.includes(college)) {
      setCollegeError("^ Please select a valid UNSW college")
    } else {
      setCollegeError('')
    }
  }, [college])

  const pickImage = async () => {
  };

  const getZidError = (zid: string) => {
    if (!zid || !zid.match('^z[0-9]{7}$')) return "^ Please enter a valid UNSW zID";
    else return ''
  }

  const emailFromZid = (zid: string) => {
    return zid + '@unsw.edu.au'
  }

  const validateStep = () => {
    return (
      (step == 1 && !zidError && !passwordError) ||
      (step == 2 && !usernameError) ||
      (step == 3 && !collegeError)
    )
  }

  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleCreateAccount = async () => {
    try {
      setIsLoading(true);
      const userCred = await createUserWithEmailAndPassword(auth, email, password1);
      const uid = userCred.user.uid;

      const newUser: User = {
        name: username,
        email: email,
        college: college,
        rewards: [],
        points: 0,
        join_date: new Date(),
        tasks: [],
        events: [],
        avatarUrl: `gs://unsw-quest.firebasestorage.app/avatars/${uid}`
      }

      console.log(uid)
      await setDoc(doc(db, 'users', uid), newUser);

      router.replace('/(tabs)');
    } catch (error: any) {
      alert('Error creating account:' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      {step === 1 && (
        <View>
          <Text>UNSW zID</Text>
          <TextInput
            style={styles.input}
            value={zid}
            onChangeText={setZid}
            autoCapitalize="none"
            placeholder="z1234567"
          />
          <Text style={styles.inputError}>{zidError}</Text>
          <Text>Select Password</Text>
          <TextInput
            style={styles.input}
            onChangeText={setPassword1}
            placeholder='Password'
            secureTextEntry
          />
          <Text style={styles.inputError}>{zidError}</Text>
          <Text>Repeat Password</Text>
          <TextInput
            style={styles.input}
            onChangeText={setPassword2}
            placeholder='Password'
            secureTextEntry
          />
        </View>
      )}

      {step === 2 && (
        <View>
          <Text>Choose a Display Name</Text>
          <TextInput
            style={styles.input}
            onChangeText={setUsername}
            autoCapitalize="none"
            placeholder="Display Name"
          />
          <Text style={styles.inputError}>{usernameError}</Text>
        </View>
      )}

      {step === 3 && (
        <>
          <Text>Which college are you in?</Text>
          <Input>
            <InputField
              style={styles.input}
              value={college}
              onChangeText={(text) => {
                setCollege(text);
              }}
              placeholder="E.g. Basser College"
              autoCapitalize="words"
            />
          </Input>

          {college.length > 0 && (
            <VStack
            >
              {collegeList
                .filter((name) =>
                  name.toLowerCase().includes(college.toLowerCase())
                )
                .slice(0, 5)
                .map((name, index) => (
                  <Box
                    key={index}
                    onTouchEnd={() => setCollege(name)}
                  >
                    <Text>{name}</Text>
                  </Box>
                ))}
            </VStack>
          )}
          <Text style={styles.inputError}>{collegeError}</Text>
        </>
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
        <HStack style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <TouchableOpacity disabled={step <= 1} onPress={handlePrev} style={[
            styles.button,
            { opacity: step <= 1 ? 0.5 : 1 }
          ]}>
            <Text style={styles.buttonText}>Back</Text>
          </TouchableOpacity>
          {step < 4 ? (
            <TouchableOpacity onPress={handleNext} style={styles.button}>
              <Text style={styles.buttonText}>Next</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={handleCreateAccount} disabled={isLoading} style={styles.button}>
              <Text style={styles.buttonText}>{isLoading ? 'Creating...' : 'Create Account'}</Text>
            </TouchableOpacity>
          )}
        </HStack>
      </View>
    </SafeAreaView>
  );
};

const styles = {
  inputError: {
    color: 'red'
  },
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