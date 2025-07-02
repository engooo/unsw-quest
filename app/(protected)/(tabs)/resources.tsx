import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { ResourceCard } from '@/components/ResourceCard';
import { exampleResourceCard, ResourceCardProps, ResourceCategory } from '@/types/ResourceCardProps';

export default function ResourcesScreen() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchText, setSearchText] = useState('');

  const filters = ['All', 'Study Help', 'Wellbeing Support', 'Career Advice'];

  const sampleResources: ResourceCardProps[] = [
    exampleResourceCard,
    {
      title: 'Mental Health Support',
      description: '24/7 mental health support hotline and after-hours SMS service for students in need of immediate assistance.',
      link: '',
      phone: '0293855418',
      category: ResourceCategory.Wellbeing
    },
    {
      title: 'Student Accommodation',
      description: 'Support and assistance with student accommodation matters. Available 8AM-6PM weekdays.',
      link: '',
      phone: '0293854346',
      category: ResourceCategory.Wellbeing
    },
    {
      title: 'UNSW Security Services',
      description: 'Campus security services including general inquiries, emergency response, night shuttle service (10:15pm-11:30pm), and safety escorts on request.',
      link: '',
      phone: '0293856000',
      category: ResourceCategory.Wellbeing
    },
    {
      title: 'UNSW Emergency Security',
      description: '24/7 emergency security hotline for urgent campus security matters. Available around the clock for immediate response.',
      link: '',
      phone: '0293856666',
      category: ResourceCategory.Wellbeing
    },
    {
      title: 'Life-Threatening Emergency',
      description: 'For life-threatening emergencies: DIAL 000 FIRST, then contact UNSW Security. This is for immediate medical, fire, or police emergencies.',
      link: '',
      phone: '000',
      category: ResourceCategory.Wellbeing
    },
  ];

  const filteredResources = sampleResources.filter(resource => {
    const matchesFilter = activeFilter === 'All' || 
      (activeFilter === 'Study Help' && resource.category === ResourceCategory.Study) ||
      (activeFilter === 'Wellbeing Support' && resource.category === ResourceCategory.Wellbeing) ||
      (activeFilter === 'Career Advice' && resource.category === ResourceCategory.Career);
    
    const matchesSearch = searchText === '' || 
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
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScrollView}>
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterTab,
                  activeFilter === filter && styles.activeFilterTab
                ]}
                onPress={() => setActiveFilter(filter)}
              >
                <Text style={[
                  styles.filterText,
                  activeFilter === filter && styles.activeFilterText
                ]}>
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
