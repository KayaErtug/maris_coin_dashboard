import { useUser } from '../context/UserProvider';
import { FaTasks, FaUsers, FaWallet, FaUserCircle } from 'react-icons/fa';

const Dashboard = () => {
  const { user, logout } = useUser();

  const cards = [
    {
      title: 'Daily Tasks',
      value: '5 / 10',
      icon: <FaTasks className="text-blue-500 text-3xl" />,
      link: '/daily-tasks-missions',
    },
    {
      title: 'Referrals',
      value: '12',
      icon: <FaUsers className="text-green-500 text-3xl" />,
      link: '/referral-management-hub',
    },
    {
      title: 'Portfolio Balance',
      value: '$1,245.50',
      icon: <FaWallet className="text-yellow-500 text-3xl" />,
      link: '/token-portfolio-balance',
    },
    {
      title: 'Profile',
      value: 'Ayarlar',
      icon: <FaUserCircle className="text-purple-500 text-3xl" />,
      link: '/user-profile-settings',
    },
  ];

  return (
    <div className="p-6">
      {/* Başlık */}
      <h1 className="text-3xl font-bold mb-6">
        Hoş geldin, <span className="text-primary">{user?.email}</span>
      </h1>

      {/* Kartlar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <a
            key={idx}
            href={card.link}
            className="bg-white rounded-xl shadow-md p-5 flex flex-col items-center justify-center hover:shadow-lg hover:scale-105 transition transform"
          >
            {card.icon}
            <h2 className="mt-4 text-lg font-semibold">{card.title}</h2>
            <p className="text-gray-500 mt-1">{card.value}</p>
          </a>
        ))}
      </div>

      {/* Çıkış butonu */}
      <div className="mt-10">
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-md"
        >
          Çıkış Yap
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
