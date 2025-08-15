import React, { useState } from 'react';
import { Search, Filter, MapPin, Clock, Languages } from 'lucide-react';
import { useStoryContext } from '../contexts/StoryContext';
import StoryCard from './StoryCard';
import LanguageFilter from './LanguageFilter';
import RewardsBanner from './RewardsBanner';

const StoryFeed: React.FC = () => {
  const { stories, filters } = useStoryContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredStories = stories.filter(story => {
    if (searchTerm && !story.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !story.originalLanguage.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    if (filters.language && story.originalLanguage !== filters.language) {
      return false;
    }
    if (filters.region && story.region !== filters.region) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Rewards Banner */}
      <RewardsBanner />

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search stories, languages, or regions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent"
            />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        {showFilters && (
          <div className="border-t pt-4 mt-4">
            <LanguageFilter />
          </div>
        )}

        {/* Statistics */}
        <div className="flex flex-wrap gap-6 text-sm text-gray-600 mt-4">
          <div className="flex items-center space-x-2">
            <Languages className="w-4 h-4" />
            <span>{new Set(stories.map(s => s.originalLanguage)).size} Languages</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span>{new Set(stories.map(s => s.region)).size} Regions</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>{filteredStories.length} Stories Available</span>
          </div>
        </div>
      </div>

      {/* Story Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>

      {filteredStories.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-10 h-10 text-orange-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No Stories Found</h3>
          <p className="text-gray-600">Try adjusting your search or filters to discover more stories.</p>
        </div>
      )}
    </div>
  );
};

export default StoryFeed;