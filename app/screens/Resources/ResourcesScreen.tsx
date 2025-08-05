import { IconSymbol } from '@/components/ui/IconSymbol';
import { ResourceCardProps, ResourceCategory } from '@/types/ResourceCardProps';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ResourceCard } from './ResourceCard';
import { LinearGradient } from 'expo-linear-gradient';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';

export default function ResourcesScreen() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchText, setSearchText] = useState('');

  const filters = ['All', 'Study Help', 'Wellbeing Support', 'Career Advice'];

  const resourcesList: ResourceCardProps[] = [
    {
      title: 'The Nucleus: Student Hub',
      description:
        "Our central student service. Student Hub is here as your first go-to point for anything you need throughout your student journey. This includes enrolments, graduation, official document requests and much other student admin requests. They'll also direct you to the right place if you're not sure where to go about an enquiry.",
      link: 'https://www.unsw.edu.au/student/contact-us',
      phone: '',
      category: ResourceCategory.Study,
    },
    {
      title: 'Campus Security',
      description:
        'Here for the campus community. To keep our campus and community safe, the Campus Protective Services are available 24/7 to assist with safety escorts, reporting crimes, lost property or emergencies on campus. Plus, download SafeZone app for safety alerts.',
      link: 'https://www.estate.unsw.edu.au/protective-services/your-safety',
      phone: '02 9385 6000',
      category: ResourceCategory.Wellbeing,
    },
    {
      title: 'Feelings and Mental Health',
      description:
        'Need some help navigating your thoughts? Psychology and Wellness is here to connect you to the care you need. Get free one-on-one or group counselling or attend wellness workshops.',
      link: 'https://www.student.unsw.edu.au/mhc',
      phone: '02 9385 5418',
      category: ResourceCategory.Wellbeing,
    },
    {
      title: 'General Health & Wellbeing',
      description:
        'Speak to a GP. The Health Service is here to help you as your first point of contact for your health and wellbeing concerns. They provide non-judgemental, quality health services for our students, staff and visitors.',
      link: 'https://www.student.unsw.edu.au/hsu',
      phone: '',
      category: ResourceCategory.Wellbeing,
    },
    {
      title: 'Accommodation',
      description:
        'Need help with housing and accommodation? Our accommodation services can assist you with finding suitable housing options, resolving accommodation issues, and providing support for your living arrangements.',
      link: 'https://www.student.unsw.edu.au/accommodation',
      phone: '02 9385 4346',
      category: ResourceCategory.Wellbeing,
    },
    {
      title: 'Uni and Life Pressures',
      description:
        'Need support to succeed while you study? Student Support Advisors can help you navigate student life so you can succeed in your studies. If you need help or information about university life, university procedures, wellbeing, or academic performance, you can get personalised advice here.',
      link: 'https://www.student.unsw.edu.au/advisors',
      phone: '',
      category: ResourceCategory.Wellbeing,
    },
    {
      title: 'Educational Adjustments',
      description:
        'Are you living with a health condition or disability that impacts your studies? We offer practical support to help you succeed in your studies. Get the right support you with adjustments for your unique needs through a Equitable Learning Plan.',
      link: 'https://www.student.unsw.edu.au/els',
      phone: '',
      category: ResourceCategory.Study,
    },
    {
      title: 'UNSW Library Services',
      description:
        "We've got research skills and support resources. Speak to our friendly Library staff at the Help Zone or online via Library chat for help on finding and using resources targeted to your studies. You can also access curated lists of key databases for your research from the Library.",
      link: 'https://www.library.unsw.edu.au/students',
      phone: '',
      category: ResourceCategory.Study,
    },
    {
      title: 'Academic and Study Skills',
      description:
        'Want to level up your academic skills? Reach your full potential by developing your academic and research skills with Academic Skills. You can get help by attending online workshops, booking individual consultations and get comprehensive feedback on your writing.',
      link: 'https://www.student.unsw.edu.au/skills',
      phone: '',
      category: ResourceCategory.Study,
    },
    {
      title: 'Special Consideration',
      description:
        "Need an extension or review on an assessment? You may be eligible for Special Consideration if you're experiencing short term challenges which affect your ability to complete an assessment, such as illness or events out of your control. Apply for this through the website.",
      link: 'https://www.student.unsw.edu.au/special-consideration',
      phone: '',
      category: ResourceCategory.Study,
    },
    {
      title: 'Aboriginal & Torres Strait Islander Community',
      description:
        "For the Aboriginal and Torres Strait Islander Community. If you're an Aboriginal and/or Torres Strait Islander student or researcher, Nura Gili: Centre for Indigenous Programs provide academic and student support services is here for you. They offer study spaces and meeting places, pathway programs and more.",
      link: 'https://www.indigenous.unsw.edu.au/current-students',
      phone: '',
      category: ResourceCategory.Wellbeing,
    },
    {
      title: 'SpeakUp at UNSW',
      description:
        "Want to report misconduct or grievances? If you experience or see anything that doesn't seem right — big or small — we want to hear about it. Speaking up allows us to understand your concerns, take necessary action, and help you find the support you need. Your voice contributes to building a culture we all want.",
      link: 'https://www.unsw.edu.au/planning-assurance/safety/safer-communities/gendered-violence',
      phone: '',
      category: ResourceCategory.Wellbeing,
    },
    {
      title: 'Gendered Violence Portal',
      description:
        "Feeling unsafe and wanting support? If you've experienced gendered violence, you can get support at the Gendered Violence Portal. You can access support for any gendered violence issue – big or small, on-campus or off-campus. We're here for you.",
      link: 'https://www.unsw.edu.au/planning-assurance/safety/safer-communities/gendered-violence',
      phone: '',
      category: ResourceCategory.Wellbeing,
    },
    {
      title: 'Sexual Health & Relationships',
      description:
        "For your sexual health and wellbeing. University life can be a time of experimentation and learning about yourself. We've got resources for you for your sexual health and for healthy relationships.",
      link: 'https://www.student.unsw.edu.au/sexualhealth',
      phone: '',
      category: ResourceCategory.Wellbeing,
    },
    {
      title: 'Legal & Advocacy Services',
      description:
        "If you're in a sticky situation and don't know what to do, Arc Legal can help you figure out your next step. Check out their online services which includes additional programs and resources, open for current Arc members.",
      link: 'https://www.arc.unsw.edu.au/help/legal-information',
      phone: '',
      category: ResourceCategory.Wellbeing,
    },
  ];

  const filteredResources = resourcesList.filter((resource) => {
    const matchesFilter =
      activeFilter === 'All' ||
      (activeFilter === 'Study Help' && resource.category === ResourceCategory.Study) ||
      (activeFilter === 'Wellbeing Support' && resource.category === ResourceCategory.Wellbeing) ||
      (activeFilter === 'Career Advice' && resource.category === ResourceCategory.Career);

    const matchesSearch =
      searchText === '' ||
      resource.title.toLowerCase().includes(searchText.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchText.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <LinearGradient colors={['#FFFFFF', '#FEF9C3']} style={{ flex: 1 }}>
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <VStack className="flex-1 p-4">
          <HStack className="justify-between items-center mb-4">
            <Heading>Resources</Heading>
          </HStack>
          <View className="mb-5">
            <View className="flex-row items-center bg-white rounded-xl px-4 py-3 shadow-md">
              <View className="mr-3">
                <IconSymbol name="magnifyingglass" size={20} color="#000" />
              </View>
              <TextInput
                className="flex-1 text-base text-black"
                placeholder="Search resources..."
                placeholderTextColor="#000"
                value={searchText}
                onChangeText={setSearchText}
              />
            </View>
          </View>

          <View className="mb-5">
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-grow-0">
              {filters.map((filter) => (
                <TouchableOpacity
                  key={filter}
                  className={`border-2 px-4 py-2 rounded-md mr-2 ${
                    activeFilter === filter
                      ? 'bg-gray-600 border-gray-600'
                      : 'bg-transparent border-gray-600'
                  }`}
                  onPress={() => setActiveFilter(filter)}
                >
                  <Text
                    className={`text-sm font-medium ${
                      activeFilter === filter ? 'text-white' : 'text-gray-600'
                    }`}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          <ScrollView className="flex-1 px-5">
            {filteredResources.length === 0 ? (
              <View className="flex-1 justify-center items-center py-10">
                <Text className="text-base text-gray-500 text-center">No resources available</Text>
              </View>
            ) : (
              filteredResources.map((resource, index) => (
                <View key={index} className="mb-4">
                  <ResourceCard
                    title={resource.title}
                    description={resource.description}
                    link={resource.link}
                    phone={resource.phone}
                    category={resource.category}
                  />
                </View>
              ))
            )}
          </ScrollView>
        </VStack>
      </SafeAreaView>
    </LinearGradient>
  );
}
