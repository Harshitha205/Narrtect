import React, { useState } from 'react';
import { Play, Pause, Heart, Share2, Globe, MapPin, Clock, Volume2, Award, Users } from 'lucide-react';
import { Story } from '../types/Story';

interface StoryCardProps {
  story: Story;
}

const StoryCard: React.FC<StoryCardProps> = ({ story }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(story.originalLanguage);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // Here you would integrate with actual audio playback
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    // Here you would update the like count in the database
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
              {story.title}
            </h3>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{story.region}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{formatDuration(story.duration)}</span>
              </div>
            </div>
          </div>
          
          {/* Language Badge */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            {story.originalLanguage}
          </div>
        </div>

        {/* Storyteller Info */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {story.storyteller.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-gray-800">{story.storyteller}</p>
            <div className="flex items-center space-x-2 text-xs text-gray-600">
              <Users className="w-3 h-3" />
              <span>{story.culturalContext}</span>
            </div>
          </div>
        </div>

        {/* Story Description */}
        <p className="text-gray-600 text-sm line-clamp-3 mb-4">
          {story.description}
        </p>
      </div>

      {/* Language Selector */}
      <div className="px-6 pb-4">
        <div className="flex items-center space-x-2 mb-3">
          <Globe className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Listen in:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {story.availableLanguages.map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLanguage(lang)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                selectedLanguage === lang
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-orange-100'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Audio Controls */}
      <div className="px-6 pb-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={handlePlayPause}
            className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6 ml-1" />
            )}
          </button>
          
          {/* Audio Progress Bar */}
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(story.playCount / 1000) * 100}%` }}
            />
          </div>

          <button className="p-2 text-gray-600 hover:text-orange-500 transition-colors">
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 py-4 bg-gray-50 border-t">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 text-sm transition-colors ${
                isLiked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              <span>{story.likes + (isLiked ? 1 : 0)}</span>
            </button>
            
            <button className="flex items-center space-x-2 text-sm text-gray-600 hover:text-orange-500 transition-colors">
              <Share2 className="w-5 h-5" />
              <span>Share</span>
            </button>
          </div>

          <div className="flex items-center space-x-2 text-sm text-orange-600">
            <Award className="w-4 h-4" />
            <span className="font-medium">+{story.rewardPoints} points</span>
          </div>
        </div>

        {story.culturalNote && (
          <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-xs text-amber-800">
              <strong>Cultural Note:</strong> {story.culturalNote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryCard;