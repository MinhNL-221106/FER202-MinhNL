import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

// Thay link ảnh mạng bằng heroImg đã import ở trên
const studentData = {
  avatar: heroImg, 
  fullName: "Nguyen Le Minh",
  studentId: "HE200305",
  className: "SE2004", 
  major: "Software Engineering",
  hobbies: ["Coding", "Listening to Music", "Learning Japanese"],
  initialStatus: true 
}

function App() {
  const { avatar, fullName, studentId, className, major, hobbies, initialStatus } = studentData;

  const [isOnline, setIsOnline] = useState(initialStatus);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [likes, setLikes] = useState(0);

  const handleToggleStatus = () => setIsOnline(!isOnline);
  const handleToggleTheme = () => setIsDarkMode(!isDarkMode);
  const handleLike = () => setLikes(likes + 1);

  return (
    <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
      
      <button 
        type="button" 
        className="theme-btn" 
        onClick={handleToggleTheme}
      >
        {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      </button>

      <div className="profile-card">
        
        <div className="avatar-section">
          <img src={avatar} className="avatar" alt="Student Avatar" />
          <span className={`status-dot ${isOnline ? 'dot-online' : 'dot-offline'}`}></span>
        </div>

        <h2>{fullName}</h2>
        <p><strong>Student ID:</strong> {studentId}</p>
        <p><strong>Class:</strong> {className}</p>
        <p><strong>Major:</strong> {major}</p>

        <div className="status-section">
          <p>
            Status: {' '}
            <span className={isOnline ? 'text-online' : 'text-offline'}>
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </p>
          <button type="button" onClick={handleToggleStatus} className="status-btn">
            Toggle Status
          </button>
        </div>

        <div className="hobbies-section">
          <h3>Hobbies</h3>
          <ul>
            {hobbies.map((hobby, index) => (
              <li key={index}>{hobby}</li>
            ))}
          </ul>
        </div>

        <div className="likes-section">
          <button type="button" className="like-btn" onClick={handleLike}>
             Like
          </button>
          <p>Total Likes: <strong>{likes}</strong></p>
        </div>

        {/* --- Phần sử dụng reactLogo và viteLogo --- */}
        <div className="tech-stack" style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '12px', color: isDarkMode ? '#aaa' : '#666' }}>Powered by</span>
          <img src={viteLogo} alt="Vite Logo" width="20" />
          <img src={reactLogo} alt="React Logo" width="20" />
        </div>

      </div>
    </div>
  )
}

export default App
