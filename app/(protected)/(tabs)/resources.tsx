import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { ResourceCard } from '@/components/ResourceCard';
import { ResourceCardProps, ResourceCategory } from '@/types/ResourceCardProps';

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
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Resources</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <IconSymbol name="magnifyingglass" size={20} color="#000" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search resources..."
              placeholderTextColor="#000"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
        </View>

        <View style={styles.filterContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScrollView}
          >
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[styles.filterTab, activeFilter === filter && styles.activeFilterTab]}
                onPress={() => setActiveFilter(filter)}
              >
                <Text
                  style={[styles.filterText, activeFilter === filter && styles.activeFilterText]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {filteredResources.length === 0 ? (
          <View style={styles.noResourcesContainer}>
            <Text style={styles.noResourcesText}>No resources available</Text>
          </View>
        ) : (
          filteredResources.map((resource, index) => (
            <View key={index} style={styles.resourceCardContainer}>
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF6E3',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  searchContainer: {
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  filterContainer: {
    marginBottom: 20,
  },
  filterScrollView: {
    flexGrow: 0,
  },
  filterTab: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#5E5E5E',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    marginRight: 8,
  },
  activeFilterTab: {
    backgroundColor: '#5E5E5E',
    borderColor: '#5E5E5E',
  },
  filterText: {
    fontSize: 14,
    color: '#5E5E5E',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#fff',
  },
  resourceCardContainer: {
    marginBottom: 16,
  },
  noResourcesContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  noResourcesText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
