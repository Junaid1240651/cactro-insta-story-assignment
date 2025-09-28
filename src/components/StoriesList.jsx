import { useState } from 'react'
import './StoriesList.css'

const StoriesList = ({ stories, onStoryClick, viewedUsers }) => {
  const [loadedImages, setLoadedImages] = useState(new Set())

  const handleImageLoad = (imageUrl) => {
    setLoadedImages(prev => new Set([...prev, imageUrl]))
  }

  const isImageLoaded = (imageUrl) => {
    return loadedImages.has(imageUrl)
  }

  return (
    <div className="stories-container">
      <header className="stories-header">
        <h1>Stories</h1>
      </header>
      
      <div className="stories-scroll-container">
        <div className="stories-list">
          {stories.map((user, userIndex) => (
            <div
              key={user.id}
              className="story-item"
              onClick={() => onStoryClick(userIndex)}
            >
              <div className={`story-ring ${viewedUsers.has(userIndex) ? 'viewed' : 'unviewed'}`}>
                <div className="story-avatar-container">
                  <img
                    src={user.userAvatar}
                    alt={user.username}
                    className={`story-avatar ${isImageLoaded(user.userAvatar) ? 'loaded' : ''}`}
                    onLoad={() => handleImageLoad(user.userAvatar)}
                  />
                  {!isImageLoaded(user.userAvatar) && (
                    <div className="avatar-placeholder">
                      <div className="placeholder-spinner"></div>
                    </div>
                  )}
                </div>
              </div>
              <span className="story-username">{user.username}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StoriesList
