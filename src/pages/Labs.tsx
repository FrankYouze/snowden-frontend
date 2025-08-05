import React, { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Play, Clock, Star, Users, Trophy, Zap } from 'lucide-react';
import apiClient from '../api'; // Adjust the import based on your project structure
import axios from 'axios';

const Labs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  type Lab = {
    id: string;
    title: string;
    category: string;
    difficulty: string;
    time: string;
    points: number;
    participants: number;
    description: string;
    tags: string[];
    completed: boolean;
    featured: boolean;
  };
  
  const [labs, setLabs] = useState<Lab[]>([]);





    useEffect(() => {
        getLabs();
    }, []);

    const getLabs = () => {
        axios
            .get("http://localhost:8000/labs")
            .then((res) => 
              
               
              res.data)
            .then((data) => {

// console.log(data);

                 // Transform the data to convert tags string to array
      const transformedData = Array.isArray(data) 
        ? data.map(lab => ({
            ...lab,
            tags: typeof lab.tags === 'string' 
              ? lab.tags.split(',').map((tag: string)  => tag.trim()) 
              : lab.tags || []
          }))
        : [];
               
                // console.log("lab ids",transformedData[0].id);
                setLabs(transformedData);
                // console.log(data);
            })
            .catch((err) =>{ alert(err)

              console.error("Error fetching labs:", err)
            });
    };




  const categories = [
    { id: 'all', name: 'All Categories', count: labs.length },
    { id: 'web', name: 'Web Exploitation', count: labs.filter(lab => lab.category === 'web').length },
    { id: 'crypto', name: 'Cryptography', count: labs.filter(lab => lab.category === 'crypto').length },
    { id: 'osint', name: 'OSINT', count: labs.filter(lab => lab.category === 'osint').length },
    { id: 'forensics', name: 'Digital Forensics', count: labs.filter(lab => lab.category === 'forensics').length },
    { id: 'reverse', name: 'Reverse Engineering', count: labs.filter(lab => lab.category === 'reverse').length },
  ];

  const difficulties = [
    { id: 'all', name: 'All Levels' },
    { id: 'Easy', name: 'Beginner', color: 'cyber-green' },
    { id: 'beginner', name: 'Beginner', color: 'cyber-green' },
    { id: 'intermediate', name: 'Intermediate', color: 'cyber-blue' },
    { id: 'advanced', name: 'Advanced', color: 'cyber-purple' },
    { id: 'expert', name: 'Expert', color: 'red-500' }
  ];

  // const labs = [
  //   {
  //     id: 1,
  //     title: 'SQL Injection Fundamentals',
  //     category: 'web',
  //     difficulty: 'beginner',
  //     time: '45 min',
  //     points: 150,
  //     participants: 234,
  //     description: 'Learn the basics of SQL injection attacks and how to exploit them.',
  //     tags: ['SQL', 'Database', 'OWASP'],
  //     completed: false,
  //     featured: true
  //   },
  //   {
  //     id: 2,
  //     title: 'Caesar Cipher Challenge',
  //     category: 'crypto',
  //     difficulty: 'beginner',
  //     time: '30 min',
  //     points: 100,
  //     participants: 189,
  //     description: 'Decode messages encrypted with the classical Caesar cipher.',
  //     tags: ['Classical', 'Cipher', 'Decryption'],
  //     completed: true,
  //     featured: false
  //   },
  //   {
  //     id: 3,
  //     title: 'Advanced XSS Exploitation',
  //     category: 'web',
  //     difficulty: 'advanced',
  //     time: '90 min',
  //     points: 400,
  //     participants: 67,
  //     description: 'Master advanced Cross-Site Scripting techniques and bypasses.',
  //     tags: ['XSS', 'JavaScript', 'DOM'],
  //     completed: false,
  //     featured: true
  //   },
  //   {
  //     id: 4,
  //     title: 'Digital Evidence Analysis',
  //     category: 'forensics',
  //     difficulty: 'intermediate',
  //     time: '120 min',
  //     points: 300,
  //     participants: 95,
  //     description: 'Analyze digital artifacts to solve a cybercrime case.',
  //     tags: ['Investigation', 'Artifacts', 'Timeline'],
  //     completed: false,
  //     featured: false
  //   },
  //   {
  //     id: 5,
  //     title: 'Social Media OSINT',
  //     category: 'osint',
  //     difficulty: 'intermediate',
  //     time: '60 min',
  //     points: 250,
  //     participants: 145,
  //     description: 'Gather intelligence from social media platforms.',
  //     tags: ['Social Media', 'Investigation', 'OSINT'],
  //     completed: false,
  //     featured: false
  //   },
  //   {
  //     id: 6,
  //     title: 'Malware Reverse Engineering',
  //     category: 'reverse',
  //     difficulty: 'expert',
  //     time: '180 min',
  //     points: 600,
  //     participants: 23,
  //     description: 'Analyze and reverse engineer malicious software.',
  //     tags: ['Malware', 'Assembly', 'Analysis'],
  //     completed: false,
  //     featured: true
  //   }
  // ];

  const getDifficultyColor = (difficulty: string) => {
    // console.log("diff ni",difficulty);
    const diff = difficulties.find(d => d.id === difficulty);
    return diff?.color || 'gray-400';
  };

  const filteredLabs = labs?.filter ?  labs.filter(lab => {
    const matchesSearch = lab.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lab.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    
                         lab.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || lab.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || lab.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  }) : [];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-orbitron font-bold text-cyber-green mb-2">Cyber Labs</h1>
          <p className="text-gray-400 font-cyber">Sharpen your skills with hands-on cybersecurity challenges</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 animate-slide-up">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search labs, topics, or tags..."
                className="w-full bg-cyber-dark/50 border border-cyber-green/30 rounded-lg pl-10 pr-4 py-3 text-white font-cyber focus:border-cyber-green focus:outline-none focus:ring-2 focus:ring-cyber-green/20 transition-all"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-cyber-dark/50 border border-cyber-green/30 rounded-lg px-4 py-3 text-white font-cyber focus:border-cyber-green focus:outline-none focus:ring-2 focus:ring-cyber-green/20 transition-all"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id} className="bg-cyber-dark">
                  {category.name} ({category.count})
                </option>
              ))}
            </select>

            {/* Difficulty Filter */}
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="bg-cyber-dark/50 border border-cyber-green/30 rounded-lg px-4 py-3 text-white font-cyber focus:border-cyber-green focus:outline-none focus:ring-2 focus:ring-cyber-green/20 transition-all"
            >
              {difficulties.map(difficulty => (
                <option key={difficulty.id} value={difficulty.id} className="bg-cyber-dark">
                  {difficulty.name}
                </option>
              ))}
            </select>
          </div>

          {/* Results Counter */}
          <div className="text-gray-400 font-cyber">
            Showing {filteredLabs.length} of {labs.length} labs
          </div>
        </div>

        {/* Labs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLabs.map((lab) => (
            <div
              key={lab.id}
              className={`bg-cyber-card backdrop-blur-md border rounded-lg p-6 hover:border-cyber-green/50 transition-all transform hover:scale-105 hover:shadow-xl hover:shadow-cyber-green/20 group relative ${
                lab.featured ? 'border-cyber-green/40' : 'border-cyber-green/20'
              }`}
            >
              {/* Featured Badge */}
              {lab.featured && (
                <div className="absolute -top-2 -right-2 bg-gradient-to-r from-cyber-blue to-cyber-purple p-2 rounded-full">
                  <Star className="w-4 h-4 text-white" />
                </div>
              )}

              {/* Completed Badge */}
              {lab.completed && (
                <div className="absolute top-4 right-4 bg-cyber-green p-1 rounded-full">
                  <Trophy className="w-4 h-4 text-cyber-dark" />
                </div>
              )}

              {/* Lab Header */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-cyber px-2 py-1 rounded-full bg-${getDifficultyColor(lab.difficulty)}/20 text-${getDifficultyColor(lab.difficulty)} border border-${getDifficultyColor(lab.difficulty)}/30`}>
                    {lab.difficulty.toUpperCase()}
                  </span>
                  <span className="text-xs font-cyber text-gray-400 uppercase">
                    {categories.find(c => c.id === lab.category)?.name.replace(' Exploitation', '').replace('Digital ', '')}
                  </span>
                </div>
                <h3 className="text-xl font-orbitron font-bold text-white mb-2 group-hover:text-cyber-green transition-colors">
                  {lab.title}
                </h3>
                <p className="text-gray-400 font-cyber text-sm">
                  {lab.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {lab.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs font-cyber px-2 py-1 bg-cyber-dark/50 text-cyber-blue rounded border border-cyber-blue/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Lab Stats */}
              <div className="flex items-center justify-between mb-6 text-sm font-cyber text-gray-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {lab.time}
                </div>
                <div className="flex items-center gap-1">
                  <Zap className="w-4 h-4" />
                  {lab.points} XP
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {lab.participants}
                </div>
              </div>

              {/* Start Button */}
              <Link
                to={`/lab/${lab.id}`}
                className={`w-full py-3 rounded-lg font-orbitron font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-2 ${
                  lab.completed
                    ? 'bg-cyber-green/20 text-cyber-green border border-cyber-green/30 hover:bg-cyber-green hover:text-cyber-dark'
                    : 'bg-gradient-to-r from-cyber-green to-cyber-blue hover:shadow-lg hover:shadow-cyber-green/50'
                }`}
              >
                <Play className="w-5 h-5" />
                {lab.completed ? 'Review Lab' : 'Start Lab'}
              </Link>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredLabs.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-cyber-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-cyber-green" />
            </div>
            <h3 className="text-xl font-orbitron font-bold text-gray-300 mb-2">No Labs Found</h3>
            <p className="text-gray-400 font-cyber">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Labs;