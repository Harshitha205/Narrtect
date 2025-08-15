import React, { useState, useEffect } from 'react';
import { Mic, Play, Pause, Square, Upload, Shield, Award, X } from 'lucide-react';

interface RecordingModalProps {
  onClose: () => void;
}

const RecordingModal: React.FC<RecordingModalProps> = ({ onClose }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'record' | 'preview' | 'metadata' | 'consent'>('record');

  // Story metadata
  const [metadata, setMetadata] = useState({
    title: '',
    description: '',
    language: '',
    region: '',
    culturalContext: '',
    genre: 'folktale',
    allowTranslation: true,
    allowDataset: false,
    licenseType: 'creative-commons'
  });

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording && !isPaused) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    // Here you would start actual audio recording
    console.log('Starting recording...');
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
    // Here you would stop recording and get the blob
    console.log('Recording stopped');

    setStep('preview');
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
    console.log(isPaused ? 'Resuming...' : 'Pausing...');
  };

  const handleUpload = async () => {
    setIsProcessing(true);
    // Here you would:
    // 1. Upload audio file
    // 2. Process with speech-to-text
    // 3. Generate translations
    // 4. Create story record
    
    setTimeout(() => {
      setIsProcessing(false);
      onClose();
      // Show success message
    }, 3000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">
            {step === 'record' && 'Record Your Story'}
            {step === 'preview' && 'Preview Recording'}
            {step === 'metadata' && 'Story Details'}
            {step === 'consent' && 'Consent & Licensing'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 'record' && (
            <div className="space-y-6">
              {/* Recording Interface */}
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 relative">
                  <div className={`w-full h-full rounded-full flex items-center justify-center transition-all duration-300 ${
                    isRecording && !isPaused
                      ? 'bg-red-500 animate-pulse' 
                      : isRecording && isPaused
                      ? 'bg-yellow-500'
                      : 'bg-gray-200'
                  }`}>
                    <Mic className={`w-16 h-16 ${
                      isRecording ? 'text-white' : 'text-gray-600'
                    }`} />
                  </div>
                  {isRecording && (
                    <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping" />
                  )}
                </div>

                <div className="mb-6">
                  <p className="text-3xl font-mono font-bold text-gray-800 mb-2">
                    {formatTime(recordingTime)}
                  </p>
                  <p className="text-gray-600">
                    {!isRecording && 'Ready to record'}
                    {isRecording && !isPaused && 'Recording...'}
                    {isRecording && isPaused && 'Paused'}
                  </p>
                </div>

                {/* Controls */}
                <div className="flex justify-center space-x-4">
                  {!isRecording ? (
                    <button
                      onClick={startRecording}
                      className="flex items-center space-x-2 px-8 py-4 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors text-lg font-medium"
                    >
                      <Mic className="w-6 h-6" />
                      <span>Start Recording</span>
                    </button>
                  ) : (
                    <div className="flex space-x-4">
                      <button
                        onClick={togglePause}
                        className="flex items-center space-x-2 px-6 py-3 bg-yellow-500 text-white rounded-full hover:bg-yellow-600 transition-colors"
                      >
                        {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                        <span>{isPaused ? 'Resume' : 'Pause'}</span>
                      </button>
                      
                      <button
                        onClick={stopRecording}
                        className="flex items-center space-x-2 px-6 py-3 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-colors"
                      >
                        <Square className="w-5 h-5" />
                        <span>Stop</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Tips */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Recording Tips:</h3>
                <ul className="text-blue-800 text-sm space-y-1">
                  <li>• Find a quiet environment</li>
                  <li>• Speak clearly and at a natural pace</li>
                  <li>• Include cultural context when appropriate</li>
                  <li>• Stories can be traditional tales, personal experiences, or cultural teachings</li>
                </ul>
              </div>
            </div>
          )}

          {step === 'preview' && (
            <div className="space-y-6">
              <div className="bg-gray-100 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-lg font-medium">Your Recording</p>
                  <p className="text-gray-600">{formatTime(recordingTime)}</p>
                </div>
                
                {/* Audio Player Mock */}
                <div className="flex items-center space-x-4">
                  <button className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 ml-1" />
                  </button>
                  <div className="flex-1 bg-gray-300 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full w-1/3" />
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setStep('record')}
                  className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Re-record
                </button>
                <button
                  onClick={() => setStep('metadata')}
                  className="flex-1 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 'metadata' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Story Title *
                  </label>
                  <input
                    type="text"
                    value={metadata.title}
                    onChange={(e) => setMetadata({...metadata, title: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                    placeholder="Enter a title for your story"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Original Language *
                  </label>
                  <input
                    type="text"
                    value={metadata.language}
                    onChange={(e) => setMetadata({...metadata, language: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                    placeholder="e.g., Quechua, Swahili, Cherokee"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Region/Community
                  </label>
                  <input
                    type="text"
                    value={metadata.region}
                    onChange={(e) => setMetadata({...metadata, region: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                    placeholder="e.g., Andes Mountains, Kenya"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Genre
                  </label>
                  <select
                    value={metadata.genre}
                    onChange={(e) => setMetadata({...metadata, genre: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                  >
                    <option value="folktale">Folktale</option>
                    <option value="legend">Legend</option>
                    <option value="personal">Personal Story</option>
                    <option value="historical">Historical</option>
                    <option value="educational">Educational</option>
                    <option value="spiritual">Spiritual</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Story Description
                </label>
                <textarea
                  value={metadata.description}
                  onChange={(e) => setMetadata({...metadata, description: e.target.value})}
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                  placeholder="Provide a brief description of your story..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cultural Context
                </label>
                <textarea
                  value={metadata.culturalContext}
                  onChange={(e) => setMetadata({...metadata, culturalContext: e.target.value})}
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                  placeholder="Share any cultural significance, traditions, or context..."
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setStep('preview')}
                  className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep('consent')}
                  className="flex-1 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 'consent' && (
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Cultural Heritage Protection
                </h3>
                <p className="text-blue-800 text-sm">
                  We respect your cultural heritage and intellectual property rights. 
                  Please review and select your preferences below.
                </p>
              </div>

              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <label className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={metadata.allowTranslation}
                      onChange={(e) => setMetadata({...metadata, allowTranslation: e.target.checked})}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-medium text-gray-800">Allow Translation</p>
                      <p className="text-sm text-gray-600">
                        Permit AI-powered translation into other languages while preserving cultural nuance.
                      </p>
                    </div>
                  </label>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <label className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={metadata.allowDataset}
                      onChange={(e) => setMetadata({...metadata, allowDataset: e.target.checked})}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-medium text-gray-800">Include in AI Training Dataset</p>
                      <p className="text-sm text-gray-600">
                        Help preserve your language by contributing to AI models for low-resource languages.
                        Your attribution will be maintained.
                      </p>
                    </div>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    License Type
                  </label>
                  <select
                    value={metadata.licenseType}
                    onChange={(e) => setMetadata({...metadata, licenseType: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
                  >
                    <option value="creative-commons">Creative Commons (CC BY-SA)</option>
                    <option value="attribution">Attribution Required</option>
                    <option value="personal">Personal Use Only</option>
                    <option value="community">Community Access Only</option>
                  </select>
                </div>
              </div>

              {/* Rewards Preview */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Award className="w-5 h-5 text-green-600" />
                  <p className="font-medium text-green-900">Estimated Rewards</p>
                </div>
                <div className="text-green-800 text-sm space-y-1">
                  <p>• Base upload: 50 points</p>
                  <p>• Translation consent: +25 points</p>
                  <p>• Dataset contribution: +75 points</p>
                  <p className="font-semibold">Total: {50 + (metadata.allowTranslation ? 25 : 0) + (metadata.allowDataset ? 75 : 0)} points</p>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setStep('metadata')}
                  className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleUpload}
                  disabled={isProcessing}
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      <span>Upload Story</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecordingModal;