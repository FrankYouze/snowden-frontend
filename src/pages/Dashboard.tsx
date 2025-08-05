import React, { useState, useEffect } from 'react';
import { Trophy, Target, Clock, Star, TrendingUp, Activity, Award, Zap } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
const Dashboard: React.FC = () => {

  const { user, } = useAuth();


  type Rank = {

    rank: number;
    name: string;
    xp: number;
    avatar: string;
    highlight?: boolean; // Optional property for current user highlight
  };

  const [leaderboard, setRanks] = useState<Rank[]>([]);


  useEffect(() => {
    getRanks();
  }, []);

  const getRanks = () => {
    axios
      .get("http://localhost:8000/rankings")
      .then((res) =>


        res.data)
      .then((data) => {

        //
        setRanks(
          data.map((item: any, index: number) => ({
            rank: index + 1,
            name: item.username,
            xp: item.xp,
            avatar: item.avatar || 'YU', // Default avatar if none provided
            highlight: item.username == user?.username // Highlight current user
          }))
        );
        // console.log(user?.name);
        // setRanks(data);
        // console.log(data);
      })
      .catch((err) => {
        alert(err)

        console.error("Error fetching labs:", err)
      });
  };







const userRankIndex = leaderboard.findIndex(player => player.name === user?.username) + 1 || 0; // Find user's rank index, default to 0 if not found
  

  const stats = [
    { label: 'Rank', value:userRankIndex , icon: <Trophy className="w-5 h-5" />, color: 'cyber-blue' },
    { label: 'XP Points', value: user?.xps, icon: <Star className="w-5 h-5" />, color: 'cyber-purple' },
    { label: 'Labs Completed', value: user?.labs_completed, icon: <Target className="w-5 h-5" />, color: 'cyber-green' },
    { label: 'Streak', value: '7 days', icon: <Zap className="w-5 h-5" />, color: 'cyber-blue' }
  ];

  const recentActivity = [
    { action: 'Completed', item: 'SQL Injection Lab', time: '2 hours ago', xp: '+150 XP' },
    { action: 'Started', item: 'Web Exploitation Series', time: '1 day ago', xp: '' },
    { action: 'Won', item: 'Weekly OSINT Challenge', time: '3 days ago', xp: '+500 XP' },
    { action: 'Unlocked', item: 'Advanced Cryptography', time: '1 week ago', xp: '+200 XP' }
  ];

  const badges = [
    { name: 'First Blood', description: 'First to solve a challenge', color: 'bg-red-500' },
    { name: 'Speed Runner', description: 'Completed 10 labs in 24h', color: 'bg-cyber-blue' },
    { name: 'OSINT Master', description: 'Solved 15+ OSINT challenges', color: 'bg-cyber-green' },
    { name: 'Crypto Wizard', description: 'Mastered cryptography basics', color: 'bg-cyber-purple' }
  ];

  // const leaderboard = [
  //   { rank: 1, name: 'CyberMaster', xp: '4,523', avatar: 'CM' },
  //   { rank: 2, name: 'HackQueen', xp: '4,201', avatar: 'HQ' },
  //   { rank: 3, name: 'SecNinja', xp: '3,987', avatar: 'SN' },
  //   { rank: 4, name: 'You', xp: '2,847', avatar: 'YU', highlight: true },
  //   { rank: 5, name: 'InfoSec101', xp: '2,654', avatar: 'IS' }
  // ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-orbitron font-bold text-cyber-blue mb-2">Mission Control</h1>
          <p className="text-gray-400 font-cyber">Track your progress and dominate the leaderboard</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12 animate-slide-up">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`bg-cyber-card backdrop-blur-md border border-${stat.color}/20 rounded-lg p-6 hover:border-${stat.color}/50 transition-all transform hover:scale-105`}
            >
              <div className={`text-${stat.color} mb-3`}>
                {stat.icon}
              </div>
              <div className="text-2xl font-orbitron font-bold mb-1">{stat.value}</div>
              <div className="text-gray-400 font-cyber text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="bg-cyber-card backdrop-blur-md border border-cyber-blue/20 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-6">
                <Activity className="w-5 h-5 text-cyber-blue" />
                <h2 className="text-xl font-orbitron font-bold">Recent Activity</h2>
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-cyber-dark/30 rounded-lg hover:bg-cyber-dark/50 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse"></div>
                      <div>
                        <p className="font-cyber">
                          <span className="text-cyber-blue">{activity.action}</span> {activity.item}
                        </p>
                        <p className="text-gray-500 text-sm">{activity.time}</p>
                      </div>
                    </div>
                    {activity.xp && (
                      <div className="text-cyber-green font-cyber font-bold">{activity.xp}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Progress Section */}
            <div className="bg-cyber-card backdrop-blur-md border border-cyber-purple/20 rounded-lg p-6 mt-8">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-cyber-purple" />
                <h2 className="text-xl font-orbitron font-bold">Progress Overview</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-cyber">Web Exploitation</span>
                    <span className="text-cyber-purple font-cyber">0%</span>
                  </div>
                  <div className="w-full bg-cyber-dark/50 rounded-full h-2">
                    <div className="bg-gradient-to-r from-cyber-purple to-cyber-blue h-2 rounded-full" style={{ width: '0%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-cyber">Cryptography</span>
                    <span className="text-cyber-green font-cyber">0%</span>
                  </div>
                  <div className="w-full bg-cyber-dark/50 rounded-full h-2">
                    <div className="bg-gradient-to-r from-cyber-green to-cyber-blue h-2 rounded-full" style={{ width: '10%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-cyber">OSINT</span>
                    <span className="text-cyber-blue font-cyber">0%</span>
                  </div>
                  <div className="w-full bg-cyber-dark/50 rounded-full h-2">
                    <div className="bg-gradient-to-r from-cyber-blue to-cyber-purple h-2 rounded-full" style={{ width: '1%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Badges */}
            <div className="bg-cyber-card backdrop-blur-md border border-cyber-green/20 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-6">
                <Award className="w-5 h-5 text-cyber-green" />
                <h2 className="text-xl font-orbitron font-bold">Latest Badges</h2>
              </div>
              <div className="space-y-4">
                {badges.map((badge, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-8 h-8 ${badge.color} rounded-full flex items-center justify-center`}>
                      <Award className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-cyber font-bold">{badge.name}</p>
                      <p className="text-gray-400 text-sm">{badge.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-cyber-card backdrop-blur-md border border-cyber-blue/20 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-6">
                <Trophy className="w-5 h-5 text-cyber-blue" />
                <h2 className="text-xl font-orbitron font-bold">Leaderboard</h2>
              </div>
              <div className="space-y-3">
                {leaderboard.map((player, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all ${player.highlight
                        ? 'bg-cyber-blue/20 border border-cyber-blue/50'
                        : 'bg-cyber-dark/30 hover:bg-cyber-dark/50'
                      }`}
                  >
                    <div className={`text-sm font-bold ${player.rank <= 3 ? 'text-cyber-green' : 'text-gray-400'}`}>
                      #{player.rank}
                    </div>
                    <div className="w-8 h-8 bg-gradient-to-br from-cyber-blue to-cyber-purple rounded-full flex items-center justify-center text-xs font-bold">
                      {player.avatar ? (
                        <img
                          src={player.avatar}
                          alt={player.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                      ) : (
                        <span>{player.name.slice(0, 2).toUpperCase()}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-cyber font-bold">{player.name}</p>
                    </div>
                    <div className="text-cyber-green font-cyber text-sm">{player.xp} XP</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;