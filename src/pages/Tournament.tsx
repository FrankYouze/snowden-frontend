import React, { useState, useEffect } from 'react';
import { Clock, Trophy, Zap, Users, Target, Star, Crown, Medal, Award } from 'lucide-react';

const Tournament: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const tournamentTasks = [
    {
      id: 1,
      title: 'Web Shell Upload',
      category: 'Web Exploitation',
      difficulty: 'intermediate',
      points: 300,
      solved: 45,
      description: 'Exploit file upload functionality to gain remote code execution on the target server.',
      objectives: ['Find file upload vulnerability', 'Bypass file type restrictions', 'Execute commands on server'],
      status: 'available'
    },
    {
      id: 2,
      title: 'JWT Token Forgery',
      category: 'Cryptography',
      difficulty: 'advanced',
      points: 500,
      solved: 23,
      description: 'Analyze and forge JWT tokens to escalate privileges in the application.',
      objectives: ['Decode JWT structure', 'Identify signing weakness', 'Forge admin token'],
      status: 'available'
    },
    {
      id: 3,
      title: 'Social Engineering OSINT',
      category: 'OSINT',
      difficulty: 'beginner',
      points: 200,
      solved: 78,
      description: 'Gather intelligence about the target organization through open source research.',
      objectives: ['Find employee information', 'Identify company structure', 'Discover potential attack vectors'],
      status: 'completed'
    },
    {
      id: 4,
      title: 'Buffer Overflow Exploitation',
      category: 'Binary Exploitation',
      difficulty: 'expert',
      points: 750,
      solved: 12,
      description: 'Exploit a buffer overflow vulnerability to gain control of program execution.',
      objectives: ['Analyze binary structure', 'Craft payload', 'Achieve code execution'],
      status: 'locked'
    },
    {
      id: 5,
      title: 'Network Packet Analysis',
      category: 'Forensics',
      difficulty: 'intermediate',
      points: 350,
      solved: 34,
      description: 'Analyze network traffic to identify malicious activity and extract sensitive data.',
      objectives: ['Parse network packets', 'Identify suspicious traffic', 'Extract hidden data'],
      status: 'available'
    },
    {
      id: 6,
      title: 'Privilege Escalation',
      category: 'System Security',
      difficulty: 'advanced',
      points: 600,
      solved: 18,
      description: 'Escalate privileges from a low-privileged user to administrator access.',
      objectives: ['Enumerate system', 'Find escalation vector', 'Gain admin access'],
      status: 'available'
    }
  ];

  const leaderboard = [
    { rank: 1, name: 'CyberNinja', score: 2850, avatar: 'CN', country: 'US', streak: 15 },
    { rank: 2, name: 'H4ckM4st3r', score: 2720, avatar: 'HM', country: 'DE', streak: 12 },
    { rank: 3, name: 'SecurityQueen', score: 2650, avatar: 'SQ', country: 'JP', streak: 18 },
    { rank: 4, name: 'ByteWarrior', score: 2580, avatar: 'BW', country: 'CA', streak: 9 },
    { rank: 5, name: 'CryptoKing', score: 2450, avatar: 'CK', country: 'UK', streak: 7 },
    { rank: 6, name: 'NetHunter', score: 2380, avatar: 'NH', country: 'AU', streak: 11 },
    { rank: 7, name: 'CodeBreaker', score: 2290, avatar: 'CB', country: 'FR', streak: 6 },
    { rank: 8, name: 'PwnMaster', score: 2150, avatar: 'PM', country: 'BR', streak: 14 }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'cyber-green';
      case 'intermediate': return 'cyber-blue';
      case 'advanced': return 'cyber-purple';
      case 'expert': return 'red-500';
      default: return 'gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'cyber-green';
      case 'completed': return 'cyber-blue';
      case 'locked': return 'gray-500';
      default: return 'gray-400';
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-5 h-5 text-yellow-400" />;
      case 2: return <Medal className="w-5 h-5 text-gray-300" />;
      case 3: return <Award className="w-5 h-5 text-amber-600" />;
      default: return <span className="text-gray-400 font-bold">#{rank}</span>;
    }
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Tournament Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-cyber-purple to-cyber-blue rounded-lg animate-pulse">
              <Trophy className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-orbitron font-black mb-4 bg-gradient-to-r from-cyber-purple via-cyber-blue to-cyber-green bg-clip-text text-transparent">
            CYBER WARFARE CHAMPIONSHIP
          </h1>
          <p className="text-xl text-gray-300 font-cyber mb-2">Weekly Elite Tournament</p>
          <p className="text-gray-400 font-cyber">Compete against the world's best ethical hackers</p>
        </div>

        {/* Tournament Timer */}
        <div className="bg-cyber-card backdrop-blur-md border border-cyber-purple/30 rounded-lg p-8 mb-12 animate-slide-up">
          <div className="text-center">
            <h2 className="text-2xl font-orbitron font-bold text-cyber-purple mb-6 flex items-center justify-center gap-2">
              <Clock className="w-6 h-6" />
              Tournament Ends In
            </h2>
            <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
              {[
                { label: 'Days', value: timeLeft.days },
                { label: 'Hours', value: timeLeft.hours },
                { label: 'Minutes', value: timeLeft.minutes },
                { label: 'Seconds', value: timeLeft.seconds }
              ].map((time, index) => (
                <div key={index} className="bg-cyber-dark/50 border border-cyber-purple/30 rounded-lg p-4">
                  <div className="text-3xl font-orbitron font-bold text-cyber-purple mb-1">
                    {time.value.toString().padStart(2, '0')}
                  </div>
                  <div className="text-sm font-cyber text-gray-400 uppercase">
                    {time.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Tasks Grid */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h2 className="text-2xl font-orbitron font-bold text-cyber-blue mb-6 flex items-center gap-2">
                <Target className="w-6 h-6" />
                Tournament Challenges
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {tournamentTasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => setSelectedTask(task.id)}
                    className={`bg-cyber-card backdrop-blur-md border rounded-lg p-6 cursor-pointer transition-all transform hover:scale-105 hover:shadow-xl group ${
                      task.status === 'locked' 
                        ? 'border-gray-500/20 opacity-60 cursor-not-allowed' 
                        : `border-${getStatusColor(task.status)}/20 hover:border-${getStatusColor(task.status)}/50`
                    } ${selectedTask === task.id ? `border-${getStatusColor(task.status)}/60 shadow-lg shadow-${getStatusColor(task.status)}/20` : ''}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-cyber px-2 py-1 rounded-full bg-${getDifficultyColor(task.difficulty)}/20 text-${getDifficultyColor(task.difficulty)} border border-${getDifficultyColor(task.difficulty)}/30`}>
                          {task.difficulty.toUpperCase()}
                        </span>
                        <div className={`w-2 h-2 rounded-full bg-${getStatusColor(task.status)} animate-pulse`}></div>
                      </div>
                      <div className="flex items-center gap-1 text-cyber-green font-cyber font-bold">
                        <Zap className="w-4 h-4" />
                        {task.points}
                      </div>
                    </div>

                    <h3 className="text-lg font-orbitron font-bold text-white mb-2 group-hover:text-cyber-blue transition-colors">
                      {task.title}
                    </h3>
                    
                    <p className="text-gray-400 font-cyber text-sm mb-4">
                      {task.category}
                    </p>

                    <div className="flex items-center justify-between text-sm font-cyber text-gray-400">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {task.solved} solved
                      </div>
                      <div className="capitalize text-xs">
                        {task.status === 'locked' ? '🔒 Locked' : 
                         task.status === 'completed' ? '✅ Completed' : 
                         '🎯 Available'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Task Description */}
            {selectedTask && (
              <div className="bg-cyber-card backdrop-blur-md border border-cyber-green/20 rounded-lg p-6 animate-slide-up">
                {(() => {
                  const task = tournamentTasks.find(t => t.id === selectedTask);
                  if (!task) return null;
                  
                  return (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-orbitron font-bold text-cyber-green">
                          Challenge Details
                        </h3>
                        <button
                          onClick={() => setSelectedTask(null)}
                          className="text-gray-400 hover:text-cyber-green transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                      
                      <div className="mb-4">
                        <h4 className="font-orbitron font-bold text-white mb-2">{task.title}</h4>
                        <p className="text-gray-300 font-cyber mb-4">{task.description}</p>
                      </div>

                      <div className="mb-6">
                        <h5 className="font-cyber font-bold text-cyber-green mb-2">Objectives:</h5>
                        <ul className="space-y-2">
                          {task.objectives.map((objective, index) => (
                            <li key={index} className="flex items-start gap-2 text-gray-300 font-cyber text-sm">
                              <div className="w-1.5 h-1.5 bg-cyber-green rounded-full mt-2 flex-shrink-0"></div>
                              {objective}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        disabled={task.status === 'locked'}
                        className={`w-full py-3 rounded-lg font-orbitron font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-2 ${
                          task.status === 'locked'
                            ? 'bg-gray-600/20 text-gray-500 cursor-not-allowed'
                            : task.status === 'completed'
                            ? 'bg-cyber-blue/20 text-cyber-blue border border-cyber-blue/30 hover:bg-cyber-blue hover:text-cyber-dark'
                            : 'bg-gradient-to-r from-cyber-green to-cyber-blue hover:shadow-lg hover:shadow-cyber-green/50'
                        }`}
                      >
                        {task.status === 'locked' ? '🔒 Locked' :
                         task.status === 'completed' ? '📊 View Solution' :
                         '🚀 Start Challenge'}
                      </button>
                    </>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Leaderboard & Rankings */}
          <div className="space-y-6">
            {/* Live Rankings */}
            <div className="bg-cyber-card backdrop-blur-md border border-cyber-blue/20 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-6">
                <Trophy className="w-5 h-5 text-cyber-blue" />
                <h2 className="text-xl font-orbitron font-bold">Live Rankings</h2>
                <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse ml-auto"></div>
              </div>
              
              <div className="space-y-3">
                {leaderboard.map((player, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all hover:bg-cyber-dark/30 ${
                      player.rank <= 3 ? 'bg-gradient-to-r from-cyber-dark/20 to-transparent border border-cyber-blue/20' : ''
                    }`}
                  >
                    <div className="flex items-center justify-center w-8">
                      {getRankIcon(player.rank)}
                    </div>
                    
                    <div className="w-8 h-8 bg-gradient-to-br from-cyber-blue to-cyber-purple rounded-full flex items-center justify-center text-xs font-bold">
                      {player.avatar}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-cyber font-bold text-white">{player.name}</p>
                        <span className="text-xs">{player.country === 'US' ? '🇺🇸' : player.country === 'DE' ? '🇩🇪' : player.country === 'JP' ? '🇯🇵' : player.country === 'CA' ? '🇨🇦' : player.country === 'UK' ? '🇬🇧' : player.country === 'AU' ? '🇦🇺' : player.country === 'FR' ? '🇫🇷' : '🇧🇷'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-cyber text-gray-400">
                        <span>{player.score} pts</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          {player.streak} streak
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tournament Stats */}
            <div className="bg-cyber-card backdrop-blur-md border border-cyber-purple/20 rounded-lg p-6">
              <h3 className="text-lg font-orbitron font-bold text-cyber-purple mb-4">Tournament Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-cyber text-gray-300">Total Participants</span>
                  <span className="font-cyber font-bold text-cyber-purple">1,247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-cyber text-gray-300">Challenges Solved</span>
                  <span className="font-cyber font-bold text-cyber-green">3,892</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-cyber text-gray-300">Prize Pool</span>
                  <span className="font-cyber font-bold text-cyber-blue">$10,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-cyber text-gray-300">Your Rank</span>
                  <span className="font-cyber font-bold text-cyber-green">#42</span>
                </div>
              </div>
            </div>

            {/* Futuristic Graph Visualization */}
            <div className="bg-cyber-card backdrop-blur-md border border-cyber-green/20 rounded-lg p-6">
              <h3 className="text-lg font-orbitron font-bold text-cyber-green mb-4">Score Distribution</h3>
              <div className="relative h-32">
                {/* Cyber Grid Background */}
                <div className="absolute inset-0 opacity-20">
                  <div className="h-full w-full bg-[linear-gradient(rgba(0,255,136,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,136,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
                </div>
                
                {/* Animated Bars */}
                <div className="flex items-end justify-between h-full px-2">
                  {[65, 45, 80, 35, 90, 25, 70, 55, 40, 85].map((height, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-t from-cyber-green to-cyber-blue rounded-t opacity-80 animate-pulse"
                      style={{ 
                        height: `${height}%`, 
                        width: '8%',
                        animationDelay: `${index * 0.1}s`
                      }}
                    ></div>
                  ))}
                </div>
                
                {/* Glowing Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-cyber-green/10 to-transparent pointer-events-none"></div>
              </div>
              <div className="text-xs font-cyber text-gray-400 text-center mt-2">
                Real-time participant performance metrics
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tournament;