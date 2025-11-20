import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Sparkles, Brain, BookOpen, Zap, ArrowRight, Play,
  MessageSquare, FileText, Target, Trophy, Star,
  CheckCircle2, Menu, X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AuthModal from "@/components/landing/AuthModal";

export default function Landing() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'signup'>('login');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroY = useTransform(scrollY, [0, 300], [0, -50]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const onStartLearning = () => {
    setAuthModalTab('signup');
    setIsAuthModalOpen(true);
  };

  const onSignIn = () => {
    setAuthModalTab('login');
    setIsAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-purple-50">

      {/* Modern Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-gray-200/50'
            : 'bg-white/60 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">

            {/* Logo */}
            <motion.div
              className="flex items-center gap-2 sm:gap-3"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl sm:text-2xl font-display font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                VaktaAI
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <a href="#features" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition">
                Features
              </a>
              <a href="#how-it-works" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition">
                How it Works
              </a>
              <a href="#pricing" className="text-sm font-medium text-gray-700 hover:text-primary-600 transition">
                Pricing
              </a>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <Button
                onClick={onSignIn}
                variant="ghost"
                className="hidden sm:flex text-gray-700 hover:text-primary-600 hover:bg-primary-50"
              >
                Login
              </Button>
              <Button
                onClick={onStartLearning}
                className="bg-gradient-to-r from-primary-500 to-secondary-600 hover:from-primary-600 hover:to-secondary-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <span className="hidden sm:inline">Start Learning Free</span>
                <span className="sm:hidden">Get Started</span>
              </Button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-4 border-t border-gray-200"
            >
              <div className="flex flex-col gap-4">
                <a href="#features" className="text-gray-700 hover:text-primary-600 font-medium">Features</a>
                <a href="#how-it-works" className="text-gray-700 hover:text-primary-600 font-medium">How it Works</a>
                <a href="#pricing" className="text-gray-700 hover:text-primary-600 font-medium">Pricing</a>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        className="pt-32 sm:pt-40 pb-20 px-4 sm:px-6 overflow-hidden"
        style={{ opacity: heroOpacity, y: heroY }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 text-sm font-medium mb-6 shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>India's #1 AI Study Companion</span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight"
              >
                Padhai Ko
                <span className="block bg-gradient-to-r from-primary-500 via-pink-500 to-secondary-600 bg-clip-text text-transparent mt-2">
                  Banao Aasan
                </span>
              </motion.h1>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
              >
                AI-powered study companion jo samjhe Hinglish, solve kare doubts instantly, aur banaye personalized study plans.{' '}
                <span className="font-semibold text-gray-900">10 lakh+ students trust karte hain.</span>
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
              >
                <Button
                  onClick={onStartLearning}
                  size="lg"
                  className="group px-8 py-6 text-base rounded-2xl bg-gradient-to-r from-primary-500 to-secondary-600 hover:from-primary-600 hover:to-secondary-700 text-white font-semibold shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-6 text-base rounded-2xl border-2 border-gray-300 hover:border-primary-500 font-semibold text-gray-700 hover:text-primary-600 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  <Play className="w-5 h-5 mr-2" />
                  <span>Watch Demo</span>
                </Button>
              </motion.div>

              {/* Social Proof */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-8"
              >
                <div>
                  <div className="text-3xl font-bold text-gray-900">10L+</div>
                  <div className="text-sm text-gray-600">Active Students</div>
                </div>
                <div className="h-12 w-px bg-gray-300" />
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-3xl font-bold text-gray-900">4.8</span>
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="text-sm text-gray-600">App Rating</div>
                </div>
                <div className="h-12 w-px bg-gray-300 hidden sm:block" />
                <div className="hidden sm:block">
                  <div className="text-3xl font-bold text-gray-900">50K+</div>
                  <div className="text-sm text-gray-600">5-Star Reviews</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right - Visual */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="relative w-full aspect-square max-w-2xl mx-auto">

                {/* Main Card - AI Chat Preview */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute inset-0 bg-white rounded-3xl shadow-2xl p-6 border border-gray-200"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center shadow-lg">
                      <Brain className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-lg">AI Tutor</div>
                      <div className="text-sm text-gray-500">Always available</div>
                    </div>
                  </div>

                  {/* Chat Preview */}
                  <div className="space-y-3">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="bg-gray-100 rounded-2xl rounded-tl-sm p-4 text-sm"
                    >
                      Electric charge kya hota hai?
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 }}
                      className="bg-gradient-to-r from-primary-500 to-secondary-600 text-white rounded-2xl rounded-tr-sm p-4 text-sm"
                    >
                      <p>Electric charge ek fundamental property hai matter ki...</p>
                      <div className="mt-3 flex gap-2">
                        <div className="px-3 py-1.5 bg-white/20 rounded-lg text-xs backdrop-blur-sm">
                          📄 Page 5
                        </div>
                        <div className="px-3 py-1.5 bg-white/20 rounded-lg text-xs backdrop-blur-sm">
                          ⚡ Coulomb's Law
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Floating Card 1 - Progress */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -10, 0]
                  }}
                  transition={{
                    opacity: { delay: 1.1 },
                    scale: { delay: 1.1 },
                    y: { duration: 3, repeat: Infinity, delay: 1.1 }
                  }}
                  whileHover={{ scale: 1.05 }}
                  className="absolute -top-4 -right-4 w-56 bg-white rounded-2xl shadow-xl p-5 border border-gray-200 cursor-pointer"
                >
                  <div className="text-xs font-semibold text-gray-500 mb-2">Today's Progress</div>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">87%</span>
                    <span className="text-sm text-gray-500">completed</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '87%' }}
                      transition={{ duration: 1.5, delay: 1.5 }}
                      className="h-full bg-gradient-to-r from-primary-500 to-secondary-600 rounded-full"
                    />
                  </div>
                </motion.div>

                {/* Floating Card 2 - Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, 10, 0]
                  }}
                  transition={{
                    opacity: { delay: 1.3 },
                    scale: { delay: 1.3 },
                    y: { duration: 3, repeat: Infinity, delay: 1.3 }
                  }}
                  whileHover={{ scale: 1.05 }}
                  className="absolute -bottom-4 -left-4 w-52 bg-white rounded-2xl shadow-xl p-5 border border-gray-200 cursor-pointer"
                >
                  <div className="text-xs font-semibold text-gray-500 mb-3">Quick Actions</div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm group cursor-pointer">
                      <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center group-hover:bg-primary-200 transition">
                        <BookOpen className="w-4 h-4 text-primary-600" />
                      </div>
                      <span className="font-medium">Resume Study</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm group cursor-pointer">
                      <div className="w-8 h-8 rounded-lg bg-secondary-100 flex items-center justify-center group-hover:bg-secondary-200 transition">
                        <Zap className="w-4 h-4 text-secondary-600" />
                      </div>
                      <span className="font-medium">Take Quiz</span>
                    </div>
                  </div>
                </motion.div>

              </div>
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4">
              Why Students <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">Love VaktaAI</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Powerful AI features designed specifically for Indian students
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: 'AI Tutor in Hinglish',
                desc: 'Ask doubts in natural Hinglish - AI samjhega aur explain karega perfectly',
                color: 'from-primary-500 to-orange-600'
              },
              {
                icon: FileText,
                title: 'Chat with PDFs',
                desc: 'Upload NCERT books, notes - AI se directly questions pucho',
                color: 'from-blue-500 to-cyan-600'
              },
              {
                icon: MessageSquare,
                title: 'Voice Conversations',
                desc: 'Bol ke doubts clear karo - AI responds with voice',
                color: 'from-purple-500 to-pink-600'
              },
              {
                icon: Target,
                title: 'Smart Quizzes',
                desc: 'Auto-generated quizzes from your study material',
                color: 'from-green-500 to-emerald-600'
              },
              {
                icon: Trophy,
                title: 'Gamified Learning',
                desc: 'Earn XP, badges, maintain streaks - padhai ho jayegi fun',
                color: 'from-yellow-500 to-orange-600'
              },
              {
                icon: Sparkles,
                title: 'Personalized Plans',
                desc: 'AI-powered study plans tailored to your goals',
                color: 'from-indigo-500 to-purple-600'
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-2xl hover:border-primary-200 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4">
              Shuru Karo <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">3 Easy Steps Me</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Upload Material', desc: 'PDFs, notes, ya YouTube videos upload karo', icon: FileText },
              { step: '02', title: 'Ask Questions', desc: 'Hinglish me doubts pucho - AI turant answer dega', icon: MessageSquare },
              { step: '03', title: 'Practice & Excel', desc: 'Quizzes solve karo, track progress, aur top karo', icon: Trophy },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="text-6xl font-display font-bold text-primary-100 mb-4">{item.step}</div>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center mb-4 shadow-lg">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-primary-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4">
              Start for <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">Free</span>
            </h2>
            <p className="text-lg text-gray-600">No credit card required • Cancel anytime</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Free',
                price: '₹0',
                period: 'forever',
                features: [
                  '5 AI questions/day',
                  'Basic document upload',
                  'Community access',
                  'Mobile app'
                ],
                cta: 'Get Started',
                popular: false
              },
              {
                name: 'Pro',
                price: '₹99',
                period: '/month',
                features: [
                  'Unlimited AI questions',
                  'Unlimited document uploads',
                  'Voice conversations',
                  'Priority support',
                  'Advanced analytics',
                  'Custom study plans'
                ],
                cta: 'Start Free Trial',
                popular: true
              },
              {
                name: 'Pro Plus',
                price: '₹199',
                period: '/month',
                features: [
                  'Everything in Pro',
                  'Live doubt clearing sessions',
                  '1-on-1 mentorship',
                  'Exam prep modules',
                  'Offline access'
                ],
                cta: 'Contact Sales',
                popular: false
              },
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`relative bg-white rounded-2xl p-8 border-2 ${
                  plan.popular ? 'border-primary-500 shadow-2xl' : 'border-gray-200'
                } transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="px-4 py-1 bg-gradient-to-r from-primary-500 to-secondary-600 text-white text-sm font-semibold rounded-full shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={onStartLearning}
                  className={`w-full py-6 text-base font-semibold rounded-xl transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-600 hover:from-primary-600 hover:to-secondary-700 text-white shadow-lg hover:shadow-xl'
                      : 'border-2 border-gray-300 hover:border-primary-500 bg-white text-gray-700 hover:text-primary-600'
                  }`}
                >
                  {plan.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-display font-bold">VaktaAI</span>
          </div>
          <p className="text-gray-400 mb-6">
            Making education accessible for every Indian student
          </p>
          <div className="text-sm text-gray-500">
            © 2025 VaktaAI. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        defaultTab={authModalTab}
      />
    </div>
  );
}
