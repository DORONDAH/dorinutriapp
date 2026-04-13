import Dashboard from './components/Dashboard';
import Login from './components/Login';
import FoodSearch from './components/FoodSearch';
import Trends from './components/Trends';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'trends'>('dashboard');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setIsLoggedIn(true);
  }, []);

  const consumed = { calories: 1200, protein: 90, carbs: 120, fat: 40 };
  const targets = { calories: 2000, protein: 150, carbs: 200, fat: 60 };

  const dummyHistory = [
    { date: '2024-04-07', calories: 1800, protein: 140, carbs: 180, fat: 55 },
    { date: '2024-04-08', calories: 2100, protein: 160, carbs: 210, fat: 65 },
    { date: '2024-04-09', calories: 1950, protein: 150, carbs: 190, fat: 60 },
    { date: '2024-04-10', calories: 2200, protein: 170, carbs: 220, fat: 70 },
    { date: '2024-04-11', calories: 1700, protein: 130, carbs: 170, fat: 50 },
    { date: '2024-04-12', calories: 2050, protein: 155, carbs: 200, fat: 62 },
    { date: '2024-04-13', calories: 1200, protein: 90, carbs: 120, fat: 40 },
  ];

  if (!isLoggedIn) return <Login />;

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {activeTab === 'dashboard' ? (
        <Dashboard consumed={consumed} targets={targets} />
      ) : (
        <div className="pt-8">
          <Trends data={dummyHistory} targetCalories={targets.calories} />
        </div>
      )}

      {showSearch && (
...
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around p-4 z-40">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center space-y-1 ${activeTab === 'dashboard' ? 'text-emerald-600' : 'text-gray-400'}`}
        >
          <span className="text-xl">🏠</span>
          <span className="text-[10px] font-bold">Today</span>
        </button>
        <button
          onClick={() => setActiveTab('trends')}
          className={`flex flex-col items-center space-y-1 ${activeTab === 'trends' ? 'text-emerald-600' : 'text-gray-400'}`}
        >
          <span className="text-xl">📊</span>
          <span className="text-[10px] font-bold">Trends</span>
        </button>
      </div>

      <button
        onClick={() => setShowSearch(true)}
        className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-8 py-4 rounded-full font-black shadow-xl shadow-emerald-200 hover:scale-105 active:scale-95 transition-all z-30"
      >
        + LOG FOOD
      </button>

      <button
        onClick={() => { localStorage.removeItem('token'); setIsLoggedIn(false); }}
        className="fixed top-4 right-4 bg-white/50 backdrop-blur-sm p-2 rounded-lg text-[10px] text-gray-400"
      >
        Logout
      </button>
    </div>
  );
}

export default App;
