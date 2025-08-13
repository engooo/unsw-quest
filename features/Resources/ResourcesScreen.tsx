import resourcesData from '@/assets/data/resources.json';
import { IconSymbol } from '@/components/library/ui/IconSymbol';
import { PageLayout } from '@/components/PageLayout';
import { useThemeScheme } from '@/hooks/useThemeScheme';
import { ResourceCardProps, ResourceCategory } from '@/types/ResourceCardProps';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ResourceCard } from './ResourceCard';

export default function ResourcesScreen() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchText, setSearchText] = useState('');
  const { colors } = useThemeScheme();

  const filters = ['All', 'Study Help', 'Wellbeing Support', 'Career Advice'];

  const resourcesList: ResourceCardProps[] = resourcesData.map((resource) => ({
    title: resource.title,
    description: resource.description,
    link: resource.link,
    phone: resource.phone,
    category:
      resource.category === 'Study'
        ? ResourceCategory.Study
        : resource.category === 'Wellbeing'
          ? ResourceCategory.Wellbeing
          : ResourceCategory.Career,
  }));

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
    <PageLayout title="Resources">
      <View className="px-5 pb-4">
        <View className="mb-6">
          <View className="flex-row items-center bg-white/90 rounded-2xl px-5 py-4 shadow-sm border border-white/80">
            <IconSymbol
              name="magnifyingglass"
              size={20}
              color="#6B7280"
              style={{ marginRight: 16 }}
            />
            <TextInput
              className="flex-1 text-base font-medium text-gray-800"
              placeholder="Search for resources..."
              placeholderTextColor="#9CA3AF"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
        </View>

        <View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-grow-0">
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter}
                className="px-5 py-3 rounded-full mr-3 shadow-sm mb-1"
                style={{
                  backgroundColor:
                    activeFilter === filter ? colors.alternate : 'rgba(255, 255, 255, 0.8)',
                }}
                onPress={() => setActiveFilter(filter)}
              >
                <Text
                  className="text-sm font-semibold tracking-wide"
                  style={{
                    color: activeFilter === filter ? 'white' : '#6B7280',
                  }}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>

      <ScrollView className="flex-1 px-5 pt-4">
        {filteredResources.length === 0 ? (
          <View className="flex-1 justify-center items-center py-15">
            <Text className="text-lg text-gray-400 text-center font-medium tracking-wide">
              No resources available
            </Text>
          </View>
        ) : (
          filteredResources.map((resource, index) => (
            <View key={index} className="mb-5">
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
    </PageLayout>
  );
}
