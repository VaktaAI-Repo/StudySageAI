import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  BookOpen, Brain, FileText, Target, Calendar, Clock,
  Zap, Award, ChevronRight, Flame, Search
} from "lucide-react";

interface DashboardStats {
  activeSessions: number;
  quizAccuracy: number;
  studyTime: number;
  goalsAchieved: number;
  totalGoals: number;
}

interface ActivityItem {
  id: string;
  icon: string;
  title: string;
  time: string;
  subject?: string;
}

interface TaskItem {
  id: string;
  icon?: string;
  status?: string;
  title?: string;
  duration?: string;
  subject?: string;
  // Additional properties for flexibility
  color?: string;
  task?: string;
  time?: string;
}

export default function Dashboard() {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState('');

  // Fetch real dashboard data
  const { data: stats } = useQuery<DashboardStats>({
    queryKey: ["/api/stats"],
  });

  const { data: recentActivity } = useQuery<ActivityItem[]>({
    queryKey: ["/api/activity"],
  });

  const { data: upcomingTasks } = useQuery<TaskItem[]>({
    queryKey: ["/api/tasks/upcoming"],
  });

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const firstName = user?.firstName || "Student";

  // Mock data for gamification (replace with real API data later)
  const streak = 7;
  const xp = 2450;
  const level = 12;
  const nextLevelXP = 3000;
  const xpProgress = (xp / nextLevelXP) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-purple-50">

      {/* Top Navigation - Modern Search Bar */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold hidden sm:block">VaktaAI</span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search or press ⌘K..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition text-sm"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-gray-100 rounded-xl transition">
              <span className="text-xl">🔔</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-xl transition">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white font-semibold text-sm">
                {firstName.charAt(0).toUpperCase()}
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 hidden sm:block" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">

        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-display font-bold mb-2">
            {greeting}, {firstName}! 👋
          </h1>
          <p className="text-gray-600">
            Aaj ke liye ready ho? Let's continue your learning journey.
          </p>
        </motion.div>

        {/* Gamification Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {[
            {
              icon: Flame,
              label: 'Study Streak',
              value: `${streak} days`,
              change: '+2 from last week',
              color: 'from-orange-500 to-red-500',
              emoji: '🔥'
            },
            {
              icon: Zap,
              label: 'XP Earned',
              value: xp.toLocaleString(),
              change: '+320 today',
              color: 'from-yellow-500 to-orange-500',
              emoji: '⚡'
            },
            {
              icon: BookOpen,
              label: 'Chapters Done',
              value: `${stats?.activeSessions || 12}/25`,
              change: '48% complete',
              color: 'from-blue-500 to-purple-500',
              emoji: '📚'
            },
            {
              icon: Target,
              label: 'Accuracy',
              value: `${stats?.quizAccuracy || 87}%`,
              change: '+5% this week',
              color: 'from-green-500 to-teal-500',
              emoji: '🎯'
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 hover:shadow-lg transition cursor-pointer"
            >
              <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{stat.emoji}</div>
              <div className="text-xl sm:text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-gray-600 mb-1 sm:mb-2">{stat.label}</div>
              <div className="text-xs text-gray-500">{stat.change}</div>
            </motion.div>
          ))}
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">

            {/* Continue Learning Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-primary-500 to-secondary-600 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden cursor-pointer"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
              </div>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="text-sm font-medium text-white/80 mb-1">Continue Learning</div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">Electric Charges & Fields</h3>
                    <div className="flex items-center gap-2 text-sm text-white/90">
                      <Clock className="w-4 h-4" />
                      <span>12 min left</span>
                      <span>•</span>
                      <span>Chapter 1 of 5</span>
                    </div>
                  </div>

                  <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-secondary-600 flex items-center justify-center hover:scale-110 transition">
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-semibold">67%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '67%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-white rounded-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions Grid */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: Brain,
                    label: 'AI Tutor',
                    desc: 'Ask any doubt',
                    color: 'from-purple-500 to-indigo-600',
                    href: '/tutor'
                  },
                  {
                    icon: FileText,
                    label: 'DocChat',
                    desc: 'Chat with PDFs',
                    color: 'from-blue-500 to-cyan-600',
                    href: '/docchat'
                  },
                  {
                    icon: Target,
                    label: 'Take Quiz',
                    desc: 'Test yourself',
                    color: 'from-pink-500 to-rose-600',
                    href: '/quiz'
                  },
                  {
                    icon: Calendar,
                    label: 'Study Plan',
                    desc: 'View schedule',
                    color: 'from-orange-500 to-amber-600',
                    href: '/study-plan'
                  },
                ].map((action, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Link href={action.href}>
                      <button className="group w-full bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition text-left">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                          <action.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="font-semibold mb-1">{action.label}</div>
                        <div className="text-sm text-gray-500">{action.desc}</div>
                      </button>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Recent Activity</h3>
                <button className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                  View All
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                {(recentActivity || [
                  { id: '1', icon: '✅', title: 'Completed quiz', time: '2 hours ago', subject: 'Physics - Chapter 1' },
                  { id: '2', icon: '🤖', title: 'Asked AI Tutor', time: '5 hours ago', subject: "Coulomb's Law explanation" },
                  { id: '3', icon: '📄', title: 'Uploaded document', time: 'Yesterday', subject: 'NCERT Chemistry notes' },
                ]).slice(0, 3).map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 5 }}
                    className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{item.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium mb-1">{item.title}</div>
                        <div className="text-sm text-gray-600 truncate">{item.subject || item.title}</div>
                      </div>
                      <div className="text-xs text-gray-500 whitespace-nowrap">{item.time}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">

            {/* Level Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-6 border border-gray-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Your Level</div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                    Level {level}
                  </div>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {level}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{xp.toLocaleString()} / {nextLevelXP.toLocaleString()} XP</span>
                  <span className="font-semibold text-gray-900">{Math.round(xpProgress)}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${xpProgress}%` }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="h-full bg-gradient-to-r from-primary-500 to-secondary-600 rounded-full"
                  />
                </div>
              </div>
            </motion.div>

            {/* Today's Schedule */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-primary-600" />
                <h3 className="font-semibold">Today's Schedule</h3>
              </div>

              <div className="space-y-3">
                {(upcomingTasks || [
                  { id: '1', time: '10:00 AM', task: 'Complete Chapter 2', color: 'orange' },
                  { id: '2', time: '02:00 PM', task: 'Take Practice Quiz', color: 'purple' },
                  { id: '3', time: '05:00 PM', task: 'Review Notes', color: 'blue' },
                ]).slice(0, 3).map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition cursor-pointer"
                  >
                    <div className={`w-1 h-full bg-${item.color || 'primary'}-500 rounded-full flex-shrink-0 mt-1`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{item.task || item.title}</div>
                      <div className="text-xs text-gray-500">{item.time || item.duration}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Leaderboard */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-yellow-600" />
                <h3 className="font-semibold">Top Performers</h3>
              </div>

              <div className="space-y-3">
                {[
                  { rank: 1, name: 'Rahul Kumar', xp: 3245, avatar: '👨‍🎓' },
                  { rank: 2, name: 'Priya Singh', xp: 3190, avatar: '👩‍🎓' },
                  { rank: 3, name: 'You', xp: 2450, avatar: '🎯', highlight: true },
                ].map((user) => (
                  <div
                    key={user.rank}
                    className={`flex items-center gap-3 p-3 rounded-xl ${
                      user.highlight ? 'bg-gradient-to-r from-primary-50 to-secondary-50 border-2 border-primary-200' : 'bg-gray-50'
                    }`}
                  >
                    <div className="text-xl font-bold text-gray-400">#{user.rank}</div>
                    <div className="text-2xl">{user.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.xp.toLocaleString()} XP</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Motivational Quote */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white"
            >
              <div className="text-3xl mb-3">💪</div>
              <div className="text-sm font-medium mb-2">Quote of the Day</div>
              <div className="text-base sm:text-lg font-semibold leading-relaxed">
                "Success is the sum of small efforts repeated day in and day out."
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </div>
  );
}
