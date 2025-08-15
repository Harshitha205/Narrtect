import React, { createContext, useContext, useState } from 'react';
import { Story } from '../types/Story';

interface StoryFilters {
  language?: string;
  region?: string;
  genre?: string;
}

interface StoryContextType {
  stories: Story[];
  filters: StoryFilters;
  updateFilters: (filters: Partial<StoryFilters>) => void;
  addStory: (story: Story) => void;
}

const StoryContext = createContext<StoryContextType | undefined>(undefined);

const mockStories: Story[] = [
  {
    id: '1',
    title: 'The Legend of the Rainbow Serpent',
    description: 'An ancient Dreamtime story about the creation of rivers and valleys, passed down through generations in the Aboriginal community.',
    storyteller: 'Elder Mary Napurrula',
    originalLanguage: 'Arrernte',
    region: 'Central Australia',
    culturalContext: 'Aboriginal Australian',
    duration: 420,
    likes: 234,
    playCount: 1567,
    rewardPoints: 150,
    availableLanguages: ['Arrernte', 'English', 'Spanish', 'French'],
    culturalNote: 'This story is shared with permission from the local Aboriginal community and represents important creation mythology.',
    genre: 'legend',
    uploadedAt: '2024-12-15T10:30:00Z'
  },
  {
    id: '2',
    title: 'The Wise Grandmother and the Magic Beans',
    description: 'A traditional tale from the Quechua people about sharing wisdom and the importance of community cooperation.',
    storyteller: 'Abuela Rosa Condori',
    originalLanguage: 'Quechua',
    region: 'Andes Mountains, Peru',
    culturalContext: 'Indigenous Quechua',
    duration: 360,
    likes: 189,
    playCount: 2341,
    rewardPoints: 175,
    availableLanguages: ['Quechua', 'Spanish', 'English', 'Portuguese'],
    culturalNote: 'This story teaches traditional values of reciprocity (ayni) central to Andean culture.',
    genre: 'folktale',
    uploadedAt: '2024-12-14T15:45:00Z'
  },
  {
    id: '3',
    title: 'The Dancing Crane and the Patient Fisherman',
    description: 'A beautiful story about patience, respect for nature, and finding harmony between humans and wildlife.',
    storyteller: 'Grandmother Keiko Tanaka',
    originalLanguage: 'Japanese',
    region: 'Hokkaido, Japan',
    culturalContext: 'Traditional Japanese',
    duration: 540,
    likes: 312,
    playCount: 1876,
    rewardPoints: 200,
    availableLanguages: ['Japanese', 'English', 'Korean', 'Mandarin'],
    culturalNote: 'Reflects the Japanese concept of wa (harmony) and connection with nature.',
    genre: 'folktale',
    uploadedAt: '2024-12-13T08:20:00Z'
  },
  {
    id: '4',
    title: 'Why the Lion Became King of the Jungle',
    description: 'An entertaining story that explains how different animals got their roles, told with humor and wisdom.',
    storyteller: 'Kojo Asante',
    originalLanguage: 'Twi',
    region: 'Ghana, West Africa',
    culturalContext: 'Akan Culture',
    duration: 300,
    likes: 156,
    playCount: 987,
    rewardPoints: 125,
    availableLanguages: ['Twi', 'English', 'French', 'Swahili'],
    culturalNote: 'Part of Anansi storytelling tradition that teaches life lessons through animal characters.',
    genre: 'folktale',
    uploadedAt: '2024-12-12T19:30:00Z'
  },
  {
    id: '5',
    title: 'The Northern Lights and the Brave Hunter',
    description: 'A mystical tale explaining the aurora borealis and the journey of a young Inuit hunter seeking his destiny.',
    storyteller: 'Elder Nukka Kanguq',
    originalLanguage: 'Inuktitut',
    region: 'Nunavut, Canada',
    culturalContext: 'Inuit Traditional',
    duration: 480,
    likes: 278,
    playCount: 1432,
    rewardPoints: 180,
    availableLanguages: ['Inuktitut', 'English', 'French', 'Danish'],
    culturalNote: 'Sacred story that connects the Inuit people to the Arctic landscape and celestial phenomena.',
    genre: 'legend',
    uploadedAt: '2024-12-11T12:15:00Z'
  },
  {
    id: '6',
    title: 'The Maori Princess and the Singing Whale',
    description: 'A story of connection between the Maori people and the ocean, featuring a princess who could communicate with sea creatures.',
    storyteller: 'Kuia Mere Williams',
    originalLanguage: 'Te Reo Māori',
    region: 'New Zealand',
    culturalContext: 'Māori',
    duration: 390,
    likes: 203,
    playCount: 1654,
    rewardPoints: 165,
    availableLanguages: ['Te Reo Māori', 'English', 'Samoan', 'Tongan'],
    culturalNote: 'Reflects the deep spiritual connection between Māori culture and the ocean (moana).',
    genre: 'legend',
    uploadedAt: '2024-12-10T16:40:00Z'
  }
];

export const StoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stories, setStories] = useState<Story[]>(mockStories);
  const [filters, setFilters] = useState<StoryFilters>({});

  const updateFilters = (newFilters: Partial<StoryFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const addStory = (story: Story) => {
    setStories(prev => [story, ...prev]);
  };

  return (
    <StoryContext.Provider value={{
      stories,
      filters,
      updateFilters,
      addStory
    }}>
      {children}
    </StoryContext.Provider>
  );
};

export const useStoryContext = () => {
  const context = useContext(StoryContext);
  if (!context) {
    throw new Error('useStoryContext must be used within a StoryProvider');
  }
  return context;
};