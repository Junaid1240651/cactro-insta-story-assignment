import { useState, useEffect, useRef, useCallback } from 'react'
import './StoryViewer.css'

const StoryViewer = ({ 
  user, 
  currentStoryIndex, 
  onNext, 
  onPrev, 
  onClose
}) => {
  const [progress, setProgress] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [imageLoaded, setImageLoaded] = useState(false)
  const intervalRef = useRef(null)
  const startTimeRef = useRef(null)
  const pausedTimeRef = useRef(0)
  const [isPaused, setIsPaused] = useState(false)

  const STORY_DURATION = 5000 // 5 seconds

  const currentStory = user.stories[currentStoryIndex]

  const stopProgress = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const resetProgress = useCallback(() => {
    setProgress(0)
    pausedTimeRef.current = 0
    stopProgress()
  }, [stopProgress])

  const startProgress = useCallback(() => {
    startTimeRef.current = Date.now() - pausedTimeRef.current
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current
      const newProgress = Math.min((elapsed / STORY_DURATION) * 100, 100)
      setProgress(newProgress)

      if (newProgress >= 100) {
        onNext()
      }
    }, 16) // ~60fps
  }, [onNext])

  useEffect(() => {
    resetProgress()
    setImageLoaded(false)
    setIsLoading(true)
  }, [currentStoryIndex, user.id, resetProgress])

  useEffect(() => {
    if (imageLoaded && !isPaused) {
      startProgress()
    } else {
      stopProgress()
    }

    return () => stopProgress()
  }, [imageLoaded, isPaused, startProgress, stopProgress])

  const pauseProgress = () => {
    if (intervalRef.current) {
      pausedTimeRef.current = Date.now() - startTimeRef.current
      stopProgress()
      setIsPaused(true)
    }
  }

  const resumeProgress = () => {
    if (imageLoaded) {
      setIsPaused(false)
    }
  }

  const handleImageLoad = () => {
    setImageLoaded(true)
    setIsLoading(false)
  }

  const handleImageError = () => {
    setIsLoading(false)
    setImageLoaded(true) // Still proceed even if image fails to load
  }

  const handleTouchStart = () => {
    pauseProgress()
  }

  const handleTouchEnd = () => {
    resumeProgress()
  }

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const centerX = rect.width / 2

    if (clickX < centerX) {
      onPrev()
    } else {
      onNext()
    }
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60))
    
    if (diffInHours < 1) {
      return 'now'
    } else if (diffInHours < 24) {
      return `${diffInHours}h`
    } else {
      const diffInDays = Math.floor(diffInHours / 24)
      return `${diffInDays}d`
    }
  }

  return (
    <div className="story-viewer">
      {/* Progress bars */}
      <div className="progress-container">
        {user.stories.map((_, index) => (
          <div key={index} className="progress-bar">
            <div 
              className="progress-fill"
              style={{
                width: index < currentStoryIndex ? '100%' : 
                       index === currentStoryIndex ? `${progress}%` : '0%'
              }}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="story-header">
        <div className="story-user-info">
          <img 
            src={user.userAvatar} 
            alt={user.username}
            className="story-header-avatar"
          />
          <div className="story-user-details">
            <span className="story-header-username">{user.username}</span>
            <span className="story-timestamp">
              {formatTime(currentStory.timestamp)}
            </span>
          </div>
        </div>
        <button className="close-button" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path 
              d="M18 6L6 18M6 6L18 18" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Story content */}
      <div 
        className="story-content"
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {isLoading && (
          <div className="story-loading">
            <div className="loading-spinner"></div>
          </div>
        )}
        
        <img
          src={currentStory.image}
          alt={`Story by ${user.username}`}
          className={`story-image ${imageLoaded ? 'loaded' : ''}`}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />

        {/* Touch areas for navigation */}
        <div className="touch-areas">
          <div className="touch-area left" onClick={(e) => { e.stopPropagation(); onPrev(); }} />
          <div className="touch-area right" onClick={(e) => { e.stopPropagation(); onNext(); }} />
        </div>
      </div>
    </div>
  )
}

export default StoryViewer
