# Instagram Stories React App

A mobile-first React application that replicates Instagram Stories functionality with smooth animations, touch interactions, and intelligent view tracking.

## 🎯 Features

### Core Functionality
- **Mobile-First Design**: Optimized specifically for mobile devices (not desktop)
- **Horizontal Scrollable Stories List**: Browse through user stories with smooth horizontal scrolling
- **Auto-Advance Stories**: Stories automatically advance every 5 seconds
- **Manual Navigation**: Tap left/right sides of screen to navigate between stories
- **Smooth Transitions**: Fluid animations and 60fps performance
- **External Data Source**: Stories loaded from JSON without external libraries

### Advanced Features
- **Smart View Tracking**: Stories marked as viewed only after ALL stories from a user are seen
- **Visual Border Feedback**: 
  - Colorful Instagram gradient for unviewed stories
  - Gray border when all user's stories have been viewed
- **Persistent Storage**: View status saved across browser sessions
- **Loading States**: Elegant loading indicators with spinners

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Quick Start

1. **Install dependencies**:
```bash
npm install
```

2. **Start development server**:
```bash
npm run dev
```

3. **Open your browser** and navigate to `http://localhost:5173`

## 📱 How to Use

### Viewing Stories
1. **Tap any profile** in the horizontal list to open their stories
3. **Tap left/right edges** to navigate between stories
4. **Tap the X button** to close the story viewer

### Visual Indicators
- **Colorful gradient border**: User has unviewed stories
- **Gray border**: All stories from user have been viewed
- **Progress bars**: Show current story position and time remaining

## 🛠️ Technical Implementation

- **React 18** with modern hooks (useState, useEffect, useCallback)
- **Vite** for lightning-fast development and building
- **CSS Modules** approach for component-specific styling
- **External JSON Data** for stories content (public/stories.json)
- **No External Libraries** for core functionality (custom touch handlers)
- **localStorage** for persistent view tracking
- **Performance optimized** with proper dependency arrays and memoization

## 📜 Available Scripts

```bash
# Start development server
npm run dev

# Build for production  
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── StoriesList.jsx       # Horizontal scrollable stories list
│   ├── StoriesList.css
│   ├── StoryViewer.jsx       # Full-screen story viewer
│   └── StoryViewer.css
├── App.jsx                   # Main application component
├── App.css                   # Global app styles
├── index.css                 # Base styles and mobile optimizations
└── main.jsx                  # Application entry point

public/
└── stories.json              # External stories data source
```

## 📊 Data Structure

Stories are loaded from `/public/stories.json` 
```

### View Tracking Storage
View status is stored in localStorage as:
```javascript
// Key: 'instagram-stories-viewed'
// Value: ["0-0", "0-1", "1-0"] // userIndex-storyIndex format
```

## 🎨 Styling & Design

### CSS Architecture
- **Component-scoped CSS** with CSS modules approach
- **Mobile-first** responsive design principles
- **Instagram-inspired** color scheme and gradients
- **Smooth 60fps animations** using CSS transforms

### Design System
- **Colors**: Dark theme (#000) with Instagram gradient borders
- **Typography**: System fonts optimized for mobile readability
- **Spacing**: Consistent 8px grid system
- **Interactions**: Touch-friendly 44px minimum tap targets

## 🔧 Key Technical Features

### State Management
- **Individual story tracking** instead of user-level tracking
- **Persistent view status** with localStorage
- **Efficient re-renders** with useCallback and proper dependencies
- **Real-time border updates** when all stories are viewed

### Performance Optimizations  
- **Image lazy loading** with loading states
- **Smooth animations** at 60fps using CSS transforms
- **Memory efficient** Set operations for view tracking
- **Optimized re-renders** with React.memo patterns

### Touch & Interaction Handling
- **Navigation zones** (left/right 30% each for navigation)  
- **Prevent default** touch behaviors where needed
- **Mouse event support** for desktop testing

## 📱 Mobile Optimizations

- **Touch-friendly interactions** with proper touch zones
- **Optimized viewport** settings for mobile browsers
- **Smooth scrolling** with CSS scroll-behavior
- **Mobile-specific CSS** optimizations and media queries
- **Responsive design** for various mobile screen sizes
- **Performance optimizations** for mobile hardware
- **Dynamic viewport height** support (100dvh)

## 🔐 Privacy & Data

### Local Storage Usage
- **View tracking only**: Stores which stories have been viewed
- **No personal data**: Only story IDs and view status
- **Browser-based**: Data remains on user's device
- **Clearable**: Standard browser storage clearing applies

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
