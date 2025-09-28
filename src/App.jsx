import { useState, useEffect, useCallback } from 'react'
import StoriesList from './components/StoriesList'
import StoryViewer from './components/StoryViewer'
import './App.css'

function App() {
  const [stories, setStories] = useState([])
  const [currentUserIndex, setCurrentUserIndex] = useState(null)
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [viewedStories, setViewedStories] = useState(new Set())

  useEffect(() => {
    fetchStories()
    loadViewedStories()
  }, [])

  const loadViewedStories = () => {
    try {
      const saved = localStorage.getItem('instagram-stories-viewed')
      if (saved) {
        setViewedStories(new Set(JSON.parse(saved)))
      }
    } catch (error) {
      console.error('Error loading viewed stories:', error)
    }
  }

  const saveViewedStories = useCallback((newViewedStories) => {
    try {
      localStorage.setItem('instagram-stories-viewed', JSON.stringify([...newViewedStories]))
    } catch (error) {
      console.error('Error saving viewed stories:', error)
    }
  }, [])

  const fetchStories = async () => {
    try {
      const response = await fetch('/stories.json')
      const data = await response.json()
      setStories(data)
    } catch (error) {
      console.error('Error fetching stories:', error)
    } finally {
      setLoading(false)
    }
  }

  const openStory = (userIndex, storyIndex = 0) => {
    setCurrentUserIndex(userIndex)
    setCurrentStoryIndex(storyIndex)
  }

  const closeStory = () => {
    // Mark current story as viewed before closing
    if (currentUserIndex !== null && currentStoryIndex !== null) {
      markStoryAsViewed(currentUserIndex, currentStoryIndex)
    }
    setCurrentUserIndex(null)
    setCurrentStoryIndex(0)
  }

  const markStoryAsViewed = useCallback((userIndex, storyIndex) => {
    const storyId = `${userIndex}-${storyIndex}`
    setViewedStories(prev => {
      const newViewedStories = new Set([...prev, storyId])
      saveViewedStories(newViewedStories)
      return newViewedStories
    })
  }, [saveViewedStories])

  const isUserFullyViewed = (userIndex) => {
    if (!stories[userIndex]) return false
    const user = stories[userIndex]
    return user.stories.every((_, storyIndex) => 
      viewedStories.has(`${userIndex}-${storyIndex}`)
    )
  }

  const getFullyViewedUsers = () => {
    const fullyViewed = new Set()
    stories.forEach((_, userIndex) => {
      if (isUserFullyViewed(userIndex)) {
        fullyViewed.add(userIndex)
      }
    })
    return fullyViewed
  }

  const nextStory = () => {
    if (currentUserIndex === null) return

    // Mark current story as viewed
    markStoryAsViewed(currentUserIndex, currentStoryIndex)

    const currentUser = stories[currentUserIndex]
    if (currentStoryIndex < currentUser.stories.length - 1) {
      setCurrentStoryIndex(currentStoryIndex + 1)
    } else {
      // Move to next user's first story
      if (currentUserIndex < stories.length - 1) {
        setCurrentUserIndex(currentUserIndex + 1)
        setCurrentStoryIndex(0)
      } else {
        closeStory()
      }
    }
  }

  const prevStory = () => {
    if (currentUserIndex === null) return

    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(currentStoryIndex - 1)
    } else {
      // Move to previous user's last story
      if (currentUserIndex > 0) {
        const prevUserIndex = currentUserIndex - 1
        const prevUser = stories[prevUserIndex]
        setCurrentUserIndex(prevUserIndex)
        setCurrentStoryIndex(prevUser.stories.length - 1)
      }
    }
  }

  // Mark story as viewed when viewing it
  useEffect(() => {
    if (currentUserIndex !== null && currentStoryIndex !== null) {
      markStoryAsViewed(currentUserIndex, currentStoryIndex)
    }
  }, [currentUserIndex, currentStoryIndex, markStoryAsViewed])

  if (loading) {
    return (
      <div className="app loading">
        <div className="loading-spinner">Loading stories...</div>
      </div>
    )
  }

  return (
    <div className="app">
      {currentUserIndex !== null ? (
        <StoryViewer
          user={stories[currentUserIndex]}
          currentStoryIndex={currentStoryIndex}
          onNext={nextStory}
          onPrev={prevStory}
          onClose={closeStory}
          totalUsers={stories.length}
          currentUserIndex={currentUserIndex}
        />
      ) : (
        <StoriesList 
          stories={stories} 
          onStoryClick={openStory} 
          viewedUsers={getFullyViewedUsers()}
        />
      )}
    </div>
  )
}

export default App
