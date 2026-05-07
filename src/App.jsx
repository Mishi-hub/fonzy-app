import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Login from './components/Login';
import { FaClock, FaTrophy, FaFire, FaCoins, FaStore, FaChartLine } from 'react-icons/fa';
import './App.css';

function App() {
  const { user, loading, updateUser } = useAuth();

  // States
  const [timer, setTimer] = useState(1500);
  const [isActive, setIsActive] = useState(false);
  const [coins, setCoins] = useState(() => user?.coins || 0);
  const [streak, setStreak] = useState(() => user?.streak || 0);
  const [focusTime, setFocusTime] = useState(() => user?.focusHours || 0);
  const [selectedTask, setSelectedTask] = useState('');
  const [tasks, setTasks] = useState(() => user?.tasks || []);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [activeTab, setActiveTab] = useState('timer');
  const [sessionType, setSessionType] = useState('focus');
  const [showMotivation, setShowMotivation] = useState(false);

  // Save user data to backend whenever it changes
  useEffect(() => {
    if (user && updateUser) {
      updateUser({ coins, streak, focusHours: focusTime, tasks });
    }
  }, [coins, streak, focusTime, tasks]);

  // Timer Logic
  useEffect(() => {
    let interval = null;
    if (isActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(timer => timer - 1);
      }, 1000);
    } else if (timer === 0 && isActive) {
      setIsActive(false);
      if (sessionType === 'focus') {
        const earnedCoins = 50;
        setCoins(prev => prev + earnedCoins);
        setFocusTime(prev => prev + 25);
        setStreak(prev => prev + 1);
        setShowMotivation(true);
        setTimeout(() => setShowMotivation(false), 4000);
        
        // Gen Z celebration!
        const messages = [
          "ATE AND LEFT NO CRUMBS! 👑",
          "ABSOLUTE LEGEND STATUS! 🔥",
          "THAT'S THE RIZZ! 💅",
          "MAIN CHARACTER ENERGY! ✨"
        ];
        alert(`🎉 ${messages[Math.floor(Math.random() * messages.length)]}\n+50 coins earned!`);
        
        setSessionType('break');
        setTimer(300);
        setIsActive(true);
      } else {
        setSessionType('focus');
        setTimer(1500);
        alert('☕ Break\'s over bestie! Let\'s lock in again! 🎯');
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timer, sessionType]);

  // Tab change detection cheez
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && isActive && sessionType === 'focus') {
        alert('⚠️ BRO NO CAP! Stay focused or the grind stops! 💀');
        setIsActive(false);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [isActive, sessionType]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    if (selectedTask === '' && sessionType === 'focus') {
      alert('Bestie, pick a task first! 🎯');
      return;
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimer(sessionType === 'focus' ? 1500 : 300);
  };

  const addTask = (taskName) => {
    const newTask = {
      id: Date.now(),
      name: taskName,
      completed: false,
      createdAt: new Date().toISOString()
    };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    setShowTaskModal(false);
  };

  const completeTask = (taskId) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, completed: true } : task
    );
    setTasks(updatedTasks);
    setCoins(prev => prev + 30);
    alert('✅ SLAYYY! Task completed! +30 coins');
  };

  // Gen Z motivational quotes array
  const quotes = [
    "it's giving productivity, bestie 💅",
    "lock in or log out 🎯",
    "no cap, u got this 🔥",
    "main character energy only 👑",
    "grind don't stop 💪",
    "periodt! ✨",
    "that's the vibe we love 💫"
  ];

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700 flex items-center justify-center">
        <div className="text-white text-2xl">loading... vibe check pending ✨</div>
      </div>
    );
  }

  // If not logged in, show login/signup page
  if (!user) {
    return <Login />;
  }

  // Leaderboard dummy data (baad mein real karenge)
  const leaderboardData = [
    { name: "FocusMaster", hours: 47, coins: 2450 },
    { name: "StudyKing", hours: 42, coins: 2100 },
    { name: "PomodoroPro", hours: 38, coins: 1890 },
    { name: user.name, hours: focusTime, coins: coins, isUser: true }
  ];

  const storeItems = [
    { name: "Premium Theme", cost: 500, icon: "🎨", desc: "dark mode flex 💅" },
    { name: "Daily Planner PDF", cost: 300, icon: "📝", desc: "get your life together bestie" },
    { name: "Focus Certificate", cost: 1000, icon: "🏆", desc: "proof u ate" },
    { name: "Wallpaper Pack", cost: 200, icon: "🎁", desc: "lock screen slay" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">F</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">FONZY</h1>
                <p className="text-xs text-purple-200">focus-frenzy 🔥</p>
              </div>
            </div>

            {/* Personalized Stats Header */}
            <div className="flex gap-6">
              <div className="text-center">
                <div className="flex items-center gap-1 text-yellow-300">
                  <FaCoins className="text-xl" />
                  <span className="font-bold text-white">{coins}</span>
                </div>
                <p className="text-xs text-purple-200">coins</p>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-1 text-orange-400">
                  <FaFire className="text-xl" />
                  <span className="font-bold text-white">{streak}</span>
                </div>
                <p className="text-xs text-purple-200">day streak</p>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-1 text-green-300">
                  <FaClock className="text-xl" />
                  <span className="font-bold text-white">{focusTime}</span>
                </div>
                <p className="text-xs text-purple-200">hours locked in</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Welcome Message - Personalized */}
      <div className="container mx-auto px-4 py-4">
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
          <p className="text-white text-lg">
            Welcome back, <span className="font-bold text-yellow-300">{user.name}</span>! 🎯
          </p>
          <p className="text-purple-200 text-sm">
            i was looking for u, bestie ✨ {quotes[Math.floor(Math.random() * quotes.length)]}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4">
        <div className="flex gap-2 bg-white/10 rounded-xl p-1 max-w-md mx-auto flex-wrap justify-center">
          {['timer', 'tasks', 'leaderboard', 'store'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all capitalize text-sm ${
                activeTab === tab
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              {tab === 'timer' && <FaClock className="inline mr-2" />}
              {tab === 'tasks' && <FaFire className="inline mr-2" />}
              {tab === 'leaderboard' && <FaTrophy className="inline mr-2" />}
              {tab === 'store' && <FaStore className="inline mr-2" />}
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Motivational Toast */}
      {showMotivation && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full shadow-2xl z-50 animate-bounce">
          🎉 {quotes[Math.floor(Math.random() * quotes.length)]} 🎉
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Timer Tab */}
        {activeTab === 'timer' && (
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="text-center mb-4">
                <span className={`px-4 py-1 rounded-full text-sm font-medium ${
                  sessionType === 'focus' 
                    ? 'bg-purple-100 text-purple-600' 
                    : 'bg-green-100 text-green-600'
                }`}>
                  {sessionType === 'focus' ? '🎯 focus mode' : '☕ touch grass bestie'}
                </span>
              </div>

              <div className="text-center">
                <div className="text-7xl font-bold text-gray-800 font-mono mb-6">
                  {formatTime(timer)}
                </div>

                {sessionType === 'focus' && (
                  <div className="mb-6">
                    <select
                      value={selectedTask}
                      onChange={(e) => setSelectedTask(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
                    >
                      <option value="">{user.name}, select ur grind today 💪</option>
                      {tasks.filter(t => !t.completed).map(task => (
                        <option key={task.id} value={task.name}>{task.name}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => setShowTaskModal(true)}
                      className="mt-2 text-sm text-purple-600 hover:text-purple-700"
                    >
                      + add a new task bestie
                    </button>
                  </div>
                )}

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={toggleTimer}
                    className={`px-8 py-3 rounded-xl font-bold text-white transition-all ${
                      isActive
                        ? 'bg-orange-500 hover:bg-orange-600'
                        : 'bg-purple-600 hover:bg-purple-700'
                    }`}
                  >
                    {isActive ? '⏸️ pause bestie' : '▶️ let\'s lock in'}
                  </button>
                  <button
                    onClick={resetTimer}
                    className="px-8 py-3 rounded-xl font-bold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all"
                  >
                    🔄 reset
                  </button>
                </div>

                <div className="mt-8 p-4 bg-purple-50 rounded-xl">
                  <p className="text-purple-600 text-sm italic">
                    "{quotes[Math.floor(Math.random() * quotes.length)]}"
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
                <h2 className="text-2xl font-bold text-gray-800">📝 tasks to slay</h2>
                <button
                  onClick={() => setShowTaskModal(true)}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all"
                >
                  + new task bestie
                </button>
              </div>

              <div className="space-y-3">
                {tasks.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">no tasks yet bestie, add one and start the grind 💪</p>
                ) : (
                  tasks.map(task => (
                    <div
                      key={task.id}
                      className={`flex items-center justify-between p-4 border rounded-xl transition-all ${
                        task.completed ? 'bg-gray-100 border-gray-200' : 'border-purple-200'
                      }`}
                    >
                      <div>
                        <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                          {task.name}
                        </h3>
                        <p className="text-xs text-gray-400">created: {new Date(task.createdAt).toLocaleDateString()}</p>
                      </div>
                      {!task.completed && (
                        <button
                          onClick={() => completeTask(task.id)}
                          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all text-sm"
                        >
                          complete (+30 coins)
                        </button>
                      )}
                      {task.completed && (
                        <span className="text-green-500 text-sm">✅ slayed it</span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard Tab */}
        {activeTab === 'leaderboard' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                🏆 main character energy
              </h2>
              <div className="space-y-3">
                {leaderboardData.map((userData, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-4 rounded-xl ${
                      userData.isUser ? 'bg-purple-100 border-2 border-purple-400' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`text-2xl font-bold ${
                        idx === 0 ? 'text-yellow-500' : idx === 1 ? 'text-gray-400' : idx === 2 ? 'text-orange-400' : 'text-gray-500'
                      }`}>
                        #{idx + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-gray-800">{userData.name}</p>
                        <p className="text-sm text-gray-500">{userData.hours} hours locked in</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaCoins className="text-yellow-500" />
                      <span className="font-bold">{userData.coins}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Store Tab */}
        {activeTab === 'store' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                🛍️ rewards shop
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {storeItems.map((item, idx) => (
                  <div key={idx} className="border rounded-xl p-4 hover:shadow-lg transition-all">
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <h3 className="font-bold text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-500 mb-3">{item.desc}</p>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1">
                        <FaCoins className="text-yellow-500" />
                        <span className="font-bold">{item.cost}</span>
                      </div>
                      <button
                        onClick={() => {
                          if (coins >= item.cost) {
                            setCoins(prev => prev - item.cost);
                            alert(`🎉 bestie u redeemed ${item.name}! slayyy ✨`);
                          } else {
                            alert(`❌ bro is broke... need ${item.cost - coins} more coins 😭`);
                          }
                        }}
                        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm"
                      >
                        redeem
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-96 max-w-[90%]">
            <h3 className="text-xl font-bold mb-4">what's the mission bestie? 🎯</h3>
            <input
              type="text"
              id="taskName"
              placeholder="e.g., finish react assignment..."
              className="w-full px-4 py-2 border rounded-lg mb-4 focus:outline-none focus:border-purple-500"
            />
            <div className="flex gap-3">
              <button
                onClick={() => {
                  const input = document.getElementById('taskName');
                  if (input.value.trim()) {
                    addTask(input.value.trim());
                    input.value = '';
                  }
                }}
                className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg"
              >
                let's go 🚀
              </button>
              <button
                onClick={() => setShowTaskModal(false)}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg"
              >
                nah, maybe later
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white/10 backdrop-blur-md mt-12 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white/80 text-sm">© 2025 FONZY - stay focused, slay the day! 🔥</p>
        </div>
      </footer>
    </div>
  );
}

export default App;