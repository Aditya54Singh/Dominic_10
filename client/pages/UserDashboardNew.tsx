import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  BookOpen,
  User,
  Users,
  Settings,
  Search,
  MessageCircle,
  Target,
  Bell,
  LogOut,
  Edit,
  Trophy,
  Calendar,
  Activity,
  Code,
  Smartphone,
  Database,
  ChevronDown,
  Menu,
  X,
  Star,
  GitBranch,
  Zap,
  Award,
  Palette,
  Camera,
  Utensils,
  Plane,
  Music,
  Briefcase,
  GraduationCap,
  CheckCircle,
  TrendingUp,
  MapPin,
  Flame,
  Github,
  Linkedin,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";
import ProfileCard from "@/components/ProfileCard";
import DiscoverFeed from "@/components/DiscoverFeed";
import UserProfileView from "@/components/UserProfileView";
import FollowingProjectsFeed from "@/components/FollowingProjectsFeed";

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState("profile");
  const [activeVerticalNav, setActiveVerticalNav] = useState("profile");
  const [selectedDomain, setSelectedDomain] = useState("");
  const [domainSwitcherOpen, setDomainSwitcherOpen] = useState(false);
  const [viewingProfile, setViewingProfile] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userOnboardingData, setUserOnboardingData] = useState<any>(null);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Load user onboarding data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('userOnboardingData');
    if (savedData) {
      const data = JSON.parse(savedData);
      setUserOnboardingData(data);
      // Set first domain as default selected domain
      if (data.domains && data.domains.length > 0) {
        setSelectedDomain(data.domains[0]);
      }
    }
  }, []);

  // Mock user data
  const user = {
    name: "Aditya Singh",
    email: "aditya@example.com",
    avatar: "AS",
    joinedDate: "Jan 2024"
  };

  // Define domain mappings
  const domainMappings = {
    "software-dev": { name: "Software Development", icon: Code, color: "bg-blue-500" },
    "web-dev": { name: "Web Development", icon: Code, color: "bg-cyan-500" },
    "mobile-dev": { name: "Mobile Development", icon: Smartphone, color: "bg-green-500" },
    "data-science": { name: "Data Science & AI", icon: Database, color: "bg-purple-500" },
    "design": { name: "UI/UX Design", icon: Palette, color: "bg-red-500" },
    "content-creation": { name: "Content Creation", icon: Camera, color: "bg-pink-500" },
    "cooking-food": { name: "Cooking & Food", icon: Utensils, color: "bg-orange-500" },
    "travel": { name: "Travel & Adventure", icon: Plane, color: "bg-emerald-500" },
    "music-arts": { name: "Music & Arts", icon: Music, color: "bg-violet-500" },
    "business": { name: "Business & Entrepreneurship", icon: Briefcase, color: "bg-yellow-500" },
    "academics": { name: "Academic Excellence", icon: GraduationCap, color: "bg-indigo-500" }
  };

  // Create user domains based on onboarding data
  const userDomains = userOnboardingData?.domains?.map((domainId: string) => {
    const mapping = domainMappings[domainId as keyof typeof domainMappings];
    const progress = Math.floor(Math.random() * 80) + 20; // Random progress for demo
    const projectsCompleted = Math.floor(Math.random() * 10) + 1;
    const mentorshipHours = Math.floor(Math.random() * 50) + 10;

    return {
      id: domainId,
      name: mapping?.name || domainId,
      icon: mapping?.icon || Code,
      color: mapping?.color || "bg-blue-500",
      progress,
      projectsCompleted,
      mentorshipHours,
      currentProjects: userOnboardingData?.projects?.map((project: any, index: number) => ({
        name: project.name || `Project ${index + 1}`,
        description: project.description || "A collaborative project",
        skills: project.techStack ? project.techStack.split(", ") : userOnboardingData?.skills?.slice(0, 3) || [],
        collaborators: Math.floor(Math.random() * 5) + 2,
        timeLeft: index === 0 ? "2 weeks left" : "1 month left",
        type: domainId.includes('web') ? 'Frontend' : domainId.includes('mobile') ? 'Mobile' : 'Full Stack'
      })) || [{
        name: `Sample ${mapping?.name || 'Tech'} Project`,
        description: `Working on exciting ${mapping?.name?.toLowerCase() || 'technology'} solutions`,
        skills: userOnboardingData?.skills?.slice(0, 3) || ['JavaScript', 'React'],
        collaborators: 3,
        timeLeft: "2 weeks left",
        type: "Project"
      }],
      upcomingEvents: [
        { name: `${mapping?.name} Workshop`, date: "Tomorrow 6:00 PM" },
        { name: `Advanced ${mapping?.name}`, date: "This Saturday 10:00 AM" }
      ]
    };
  }) || [];

  const getCurrentDomain = () => {
    if (!userDomains || userDomains.length === 0) {
      // Fallback domain if no onboarding data
      return {
        id: "general",
        name: "General",
        icon: Code,
        color: "bg-blue-500",
        progress: 0,
        projectsCompleted: 0,
        mentorshipHours: 0,
        currentProjects: [],
        upcomingEvents: []
      };
    }
    return userDomains.find(domain => domain.id === selectedDomain) || userDomains[0];
  };

  // Generate profile data based on onboarding data and selected domain
  const generateProfileForDomain = () => {
    const currentDomain = getCurrentDomain();

    const getUserTitle = () => {
      const isTechDomain = ['software-dev', 'web-dev', 'mobile-dev', 'data-science', 'design'].includes(selectedDomain);

      if (isTechDomain) {
        if (selectedDomain === 'web-dev' || selectedDomain === 'software-dev') {
          return userOnboardingData?.experience === 'advanced' ? 'Senior Software Engineer' :
                 userOnboardingData?.experience === 'intermediate' ? 'Software Engineer' : 'Junior Developer';
        }
        if (selectedDomain === 'data-science') return 'Data Scientist';
        if (selectedDomain === 'design') return 'UI/UX Designer';
        if (selectedDomain === 'mobile-dev') return 'Mobile App Developer';
        return 'Tech Professional';
      } else {
        if (selectedDomain === 'content-creation') return 'Content Creator';
        if (selectedDomain === 'cooking-food') return 'Food Enthusiast';
        if (selectedDomain === 'travel') return 'Travel Blogger';
        if (selectedDomain === 'music-arts') return 'Artist';
        if (selectedDomain === 'business') return 'Entrepreneur';
        if (selectedDomain === 'academics') return 'Academic';
        return 'Creative Professional';
      }
    };

    return {
      id: 'user',
      name: user.name,
      title: getUserTitle(),
      company: 'Tech Startup',
      avatar: user.avatar,
      experience: userOnboardingData?.experience === 'beginner' ? '< 1 Year' :
                  userOnboardingData?.experience === 'intermediate' ? '1-3 Years' :
                  userOnboardingData?.experience === 'advanced' ? '3+ Years' : '2 Years',
      leetcodeRank: userOnboardingData?.leetcodeRank || userOnboardingData?.gfgRank || '#--',
      domains: [currentDomain.name],
      projectsCollaborated: currentDomain.projectsCompleted,
      mentorshipHours: currentDomain.mentorshipHours,
      skills: userOnboardingData?.skills?.slice(0, 3) || ['JavaScript', 'React', 'Node.js']
    };
  };

  // Sample user profiles for Connect section
  const communityProfiles = [
    {
      id: "1",
      name: "Rajesh Kumar",
      title: "Full Stack Developer",
      location: "Bangalore, India",
      avatar: "RK",
      bio: "Passionate about building scalable web applications. Love mentoring juniors and collaborating on open-source projects. Always excited to learn new technologies!",
      description: "Senior developer with 5+ years of experience in building production-ready applications. Currently working on microservices architecture and leading a team of 8 developers at TechCorp.",
      achievements: ["���� Hackathon Winner 2024", "🚀 Led 5+ successful projects", "⭐ 4.9/5 mentor rating"],
      communities: [
        { name: "Web Development Hub", role: "Core Member", members: "2.3k" },
        { name: "React Enthusiasts", role: "Moderator", members: "1.8k" },
        { name: "Open Source Contributors", role: "Active Contributor", members: "950" }
      ],
      projects: 12,
      connections: 156,
      skills: ["React", "Node.js", "MongoDB", "AWS"],
      experience: "3 years",
      currentFocus: "Microservices & DevOps",
      availability: "Available for mentoring"
    },
    {
      id: "2",
      name: "Priya Sharma",
      title: "Mobile App Developer",
      location: "Mumbai, India",
      avatar: "PS",
      bio: "Flutter enthusiast with a passion for creating beautiful, user-friendly mobile experiences. Experienced in both iOS and Android development.",
      description: "Mobile development specialist who has published 15+ apps on Play Store and App Store. Expert in cross-platform development and UI/UX design principles.",
      achievements: ["📱 10+ apps published", "🎯 100k+ downloads", "🌟 Google Play featured"],
      communities: [
        { name: "Flutter Developers India", role: "Community Lead", members: "3.1k" },
        { name: "Mobile UI/UX Designers", role: "Active Member", members: "1.2k" },
        { name: "Startup Builders Network", role: "Mentor", members: "780" }
      ],
      projects: 8,
      connections: 89,
      skills: ["Flutter", "Dart", "Firebase", "Swift"],
      experience: "2 years",
      currentFocus: "Cross-platform Development",
      availability: "Open to collaborations"
    },
    {
      id: "3",
      name: "Arjun Patel",
      title: "Data Scientist",
      location: "Pune, India",
      avatar: "AP",
      bio: "ML engineer passionate about solving real-world problems with AI. Love working on recommendation systems and computer vision projects.",
      description: "AI/ML researcher with focus on computer vision and NLP. Currently working on recommendation systems that serve 50M+ users. Published researcher with 3 papers.",
      achievements: ["🧠 ML model in production", "📊 Kaggle Expert", "🔬 2 research papers"],
      communities: [
        { name: "Data Science Hub India", role: "Technical Lead", members: "4.2k" },
        { name: "AI/ML Researchers", role: "Research Contributor", members: "2.7k" },
        { name: "Python Developers", role: "Core Member", members: "5.8k" }
      ],
      projects: 6,
      connections: 234,
      skills: ["Python", "TensorFlow", "Scikit-learn", "SQL"],
      experience: "4 years",
      currentFocus: "Computer Vision & NLP",
      availability: "Looking for research collaborations"
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  const renderMainContent = () => {
    if (activeTab === "profile" || activeVerticalNav === "profile") {
      return (
        <div className="space-y-12 animate-in slide-in-from-top-4 duration-700">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">
                {getCurrentDomain().name} Collaboration Hub
              </h1>
              <p className="text-muted-foreground">
                Connect, collaborate, and build amazing projects with peers
              </p>
            </div>
            <Button className="sm:w-auto transform transition-all duration-200 hover:scale-105">
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>

          {/* Section 1: New Profile Header */}
          <div className="animate-in slide-in-from-top-4 duration-500 mb-8">
            <Card className="bg-card border hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                  {/* Profile Photo */}
                  <div className="relative group">
                    <Avatar className="w-24 h-24 border-4 border-border">
                      <AvatarFallback className="bg-primary text-white text-2xl font-bold">
                        {user.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <Edit className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Profile Details */}
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h1 className="text-2xl sm:text-3xl font-bold">{user.name}</h1>
                          <Badge className="bg-green-600 hover:bg-green-700">
                            <Star className="w-3 h-3 mr-1" />
                            Level {getCurrentDomain().progress > 80 ? '12' : getCurrentDomain().progress > 50 ? '8' : '5'}
                          </Badge>
                        </div>
                        <p className="text-lg text-muted-foreground mb-3">
                          {generateProfileForDomain().title} | {getCurrentDomain().name} Specialist | Community Mentor
                        </p>
                        <p className="text-muted-foreground leading-relaxed max-w-2xl">
                          Passionate about {getCurrentDomain().name.toLowerCase()} with expertise in modern technologies.
                          Love building scalable solutions and mentoring upcoming developers in the community.
                        </p>
                      </div>
                      <Button className="sm:w-auto">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        Mumbai, India
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Joined {user.joinedDate}
                      </div>
                      <div className="flex items-center gap-1">
                        <Flame className="w-4 h-4 text-orange-500" />
                        15-day streak
                      </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-3">
                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                        <Github className="w-4 h-4" />
                        GitHub
                      </Button>
                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Section 2: Collaboration Stats */}
          <div className="animate-in slide-in-from-top-4 duration-500 delay-100 mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="hover:shadow-lg transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-blue-500 mb-2">{Math.floor(Math.random() * 20) + 15}</div>
                  <div className="text-sm text-muted-foreground">Total Collaborations</div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-yellow-500 mb-2">4.{Math.floor(Math.random() * 3) + 6}</div>
                  <div className="text-sm text-muted-foreground">Rating</div>
                  <div className="flex justify-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-green-500 mb-2">{getCurrentDomain().currentProjects?.length || 2}</div>
                  <div className="text-sm text-muted-foreground">Active Projects</div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-purple-500 mb-2">{Math.floor(Math.random() * 15) + 8}</div>
                  <div className="text-sm text-muted-foreground">Testimonials</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Section 3: Enhanced Activity Overview & Project Deadlines */}
          <div className="animate-in slide-in-from-top-4 duration-500 delay-200">
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              {/* Enhanced Activity Overview */}
              <Card className="transform transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="w-5 h-5 text-primary animate-pulse" />
                    <span>Activity Overview</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* This Week Stats */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      This Week
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-500">28h</div>
                        <div className="text-xs text-muted-foreground">Focus Time</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-500">15</div>
                        <div className="text-xs text-muted-foreground">Tasks Done</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-yellow-500">3</div>
                        <div className="text-xs text-muted-foreground">Milestones</div>
                      </div>
                    </div>
                  </div>

                  {/* Detailed Activity Timeline */}
                  <div>
                    <h4 className="font-semibold mb-3 text-sm text-muted-foreground">Recent Activity</h4>
                    <div className="space-y-3">
                      {[
                        { action: "Completed React Advanced Patterns course", time: "2 hours ago", type: "completed", details: "3-hour comprehensive course" },
                        { action: "Started TypeScript Deep Dive project", time: "5 hours ago", type: "started", details: "Personal learning project" },
                        { action: "Mentored 3 junior developers", time: "1 day ago", type: "mentor", details: "Code review and guidance session" },
                        { action: "Contributed to open source project", time: "2 days ago", type: "contribution", details: "Bug fix in React library" },
                        { action: "Attended tech meetup", time: "3 days ago", type: "learning", details: "JavaScript community meetup" }
                      ].map((activity, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg transition-colors hover:bg-muted/50">
                          <div className={`w-2 h-2 rounded-full mt-2 ${
                            activity.type === 'completed' ? 'bg-green-500' :
                            activity.type === 'started' ? 'bg-blue-500' :
                            activity.type === 'mentor' ? 'bg-orange-500' :
                            activity.type === 'contribution' ? 'bg-purple-500' : 'bg-cyan-500'
                          }`} />
                          <div className="flex-1">
                            <div className="text-sm font-medium">{activity.action}</div>
                            <div className="text-xs text-muted-foreground">{activity.details}</div>
                            <div className="text-xs text-muted-foreground mt-1">{activity.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Weekly Progress */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">Weekly Progress</span>
                      <span className="text-sm font-bold text-green-500">+12%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-gradient-to-r from-primary to-primary/60 h-2 rounded-full transition-all duration-1000" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Enhanced Project Deadlines */}
              <Card className="transform transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-orange-500 animate-pulse" />
                    <span>Project Deadlines</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      name: "E-commerce Dashboard",
                      description: "Building a comprehensive admin dashboard with real-time analytics and inventory management",
                      dueDate: "Dec 15, 2024",
                      priority: "High",
                      skills: ["React", "TypeScript", "Chart.js", "Node.js"],
                      progress: 75,
                      daysLeft: 3
                    },
                    {
                      name: "Mobile Learning App",
                      description: "Cross-platform mobile app for interactive learning with offline capabilities",
                      dueDate: "Jan 20, 2025",
                      priority: "Medium",
                      skills: ["React Native", "SQLite", "Redux"],
                      progress: 45,
                      daysLeft: 35
                    },
                    {
                      name: "AI Chat Platform",
                      description: "Intelligent chatbot integration with natural language processing capabilities",
                      dueDate: "Feb 10, 2025",
                      priority: "Low",
                      skills: ["Python", "FastAPI", "OpenAI", "WebSocket"],
                      progress: 20,
                      daysLeft: 56
                    }
                  ].map((project, index) => (
                    <div key={index} className={`p-4 rounded-lg border transform transition-all duration-200 hover:scale-[1.02] ${
                      project.priority === 'High' ? 'bg-red-500/10 border-red-500/20 hover:bg-red-500/15' :
                      project.priority === 'Medium' ? 'bg-yellow-500/10 border-yellow-500/20 hover:bg-yellow-500/15' :
                      'bg-green-500/10 border-green-500/20 hover:bg-green-500/15'
                    }`}>
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="font-medium text-sm">{project.name}</div>
                            <Badge variant={project.priority === 'High' ? 'destructive' : project.priority === 'Medium' ? 'default' : 'secondary'} className="text-xs">
                              {project.priority}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                            {project.description}
                          </p>
                          <div className="text-xs text-muted-foreground mb-2">
                            Due: {project.dueDate} ({project.daysLeft} days left)
                          </div>

                          {/* Skills Used */}
                          <div className="flex flex-wrap gap-1 mb-2">
                            {project.skills.map((skill, skillIndex) => (
                              <Badge key={skillIndex} variant="outline" className="text-xs px-2 py-0.5 bg-primary/10 border-primary/30 text-primary">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-muted-foreground">Progress</span>
                        <span className="text-xs font-semibold">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-primary to-primary/60 h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Section 4: Activity Overview + Deadlines */}
          <div className="animate-in slide-in-from-left-4 duration-700 delay-200">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Activity Overview */}
              <Card className="transform transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="w-5 h-5 text-primary" />
                    <span>Activity Overview</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: 'Daily', value: getCurrentDomain().progress - 10, color: 'text-green-500' },
                      { label: 'Weekly', value: getCurrentDomain().progress + 5, color: 'text-blue-500' },
                      { label: 'Monthly', value: getCurrentDomain().progress, color: 'text-purple-500' }
                    ].map((item, index) => (
                      <div key={index} className="text-center transform transition-all duration-300 hover:scale-110">
                        <div className={`text-2xl font-bold ${item.color} animate-in zoom-in duration-500`} style={{ animationDelay: `${index * 200}ms` }}>
                          {item.value}%
                        </div>
                        <div className="text-xs text-muted-foreground">{item.label}</div>
                        <Badge variant="outline" className="text-xs mt-1">
                          {item.value >= 80 ? 'Very Active' : item.value >= 60 ? 'Active' : 'Moderate'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Deadlines */}
              <Card className="transform transition-all duration-300 hover:shadow-lg hover:border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-orange-500 animate-pulse" />
                    <span>Project Deadlines</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg transform transition-all duration-200 hover:scale-[1.02] hover:bg-red-500/15 animate-in slide-in-from-right-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-sm text-red-700 dark:text-red-400">E-commerce MVP</div>
                        <div className="text-xs text-muted-foreground">Due in 3 days</div>
                      </div>
                      <Badge variant="destructive" className="text-xs animate-bounce">Urgent</Badge>
                    </div>
                  </div>
                  
                  <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg transform transition-all duration-200 hover:scale-[1.02] hover:bg-yellow-500/15 animate-in slide-in-from-right-2 delay-100">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-sm text-yellow-700 dark:text-yellow-400">Mobile App Prototype</div>
                        <div className="text-xs text-muted-foreground">Due in 1 week</div>
                      </div>
                      <Badge variant="outline" className="text-xs border-yellow-500/50">Soon</Badge>
                    </div>
                  </div>

                  <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg transform transition-all duration-200 hover:scale-[1.02] hover:bg-green-500/15 animate-in slide-in-from-right-2 delay-200">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-sm text-green-700 dark:text-green-400">Data Analysis Report</div>
                        <div className="text-xs text-muted-foreground">Due in 2 weeks</div>
                      </div>
                      <Badge variant="outline" className="text-xs border-green-500/50">On Track</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Section 5: Projects from People You Follow - Full Width */}
          <div className="animate-in slide-in-from-right-4 duration-700 delay-400">
            <Card className="transform transition-all duration-300 hover:shadow-lg hover:border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span>Projects from People You Follow</span>
                  <Badge variant="secondary" className="text-xs animate-pulse">Live Updates</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="max-h-[500px] overflow-y-auto custom-scrollbar">
                <FollowingProjectsFeed selectedDomain={selectedDomain} />
              </CardContent>
            </Card>
          </div>


          {/* Section 6: Enhanced Recent Collaboration Ratings - Full Width */}
          <div className="animate-in slide-in-from-left-4 duration-700 delay-600">
            <Card className="transform transition-all duration-300 hover:shadow-lg hover:border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    <span>Recent Collaboration Ratings</span>
                    <Badge className="bg-green-600 hover:bg-green-700">
                      4.8/5 Average
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {Math.floor(Math.random() * 15) + 8} total reviews
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      name: 'Rajesh Kumar',
                      project: 'E-commerce Platform',
                      rating: 5,
                      feedback: 'Excellent frontend work and great communication. Delivered high-quality code and was very responsive to feedback.',
                      time: '2 days ago',
                      role: 'Senior Developer',
                      skills: ['React', 'TypeScript'],
                      duration: '3 weeks'
                    },
                    {
                      name: 'Priya Sharma',
                      project: 'Mobile Banking App',
                      rating: 4,
                      feedback: 'Strong technical skills, delivered on time. Great problem-solving approach and clean code structure.',
                      time: '1 week ago',
                      role: 'Tech Lead',
                      skills: ['React Native', 'Node.js'],
                      duration: '2 weeks'
                    },
                    {
                      name: 'Arjun Patel',
                      project: 'Data Analytics Dashboard',
                      rating: 5,
                      feedback: 'Outstanding problem-solving abilities and attention to detail. Excellent collaboration skills.',
                      time: '2 weeks ago',
                      role: 'Data Scientist',
                      skills: ['Python', 'Chart.js'],
                      duration: '4 weeks'
                    },
                    {
                      name: 'Meera Singh',
                      project: 'Learning Management System',
                      rating: 5,
                      feedback: 'Innovative solutions and great teamwork. Always ready to help and share knowledge with the team.',
                      time: '3 weeks ago',
                      role: 'Product Manager',
                      skills: ['Vue.js', 'Firebase'],
                      duration: '5 weeks'
                    }
                  ].map((collab, index) => (
                    <div
                      key={index}
                      className="p-5 bg-gradient-to-br from-muted/30 to-muted/10 rounded-lg border border-border/50 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-md hover:border-primary/30 cursor-pointer group"
                      style={{ animationDelay: `${index * 150}ms` }}
                    >
                      <div className="flex items-start space-x-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg">
                          {collab.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <div className="font-semibold text-sm group-hover:text-primary transition-colors">{collab.name}</div>
                            <div className="flex items-center">
                              {renderStars(collab.rating)}
                              <span className="ml-1 text-xs font-semibold text-yellow-600">{collab.rating}.0</span>
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground mb-1">{collab.role}</div>
                          <div className="text-xs font-medium text-primary">{collab.project}</div>
                        </div>
                      </div>

                      <blockquote className="text-sm text-muted-foreground italic leading-relaxed mb-4 pl-4 border-l-2 border-primary/30">
                        "{collab.feedback}"
                      </blockquote>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {collab.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="text-xs bg-primary/10 text-primary border-primary/20">
                            {skill}
                          </Badge>
                        ))}\n                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Duration: {collab.duration}</span>
                        <span>{collab.time}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* View All Reviews Button */}
                <div className="mt-6 text-center">
                  <Button variant="outline" className="w-full sm:w-auto">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    View All Reviews
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      );
    } else if (activeTab === "connect") {
      return (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">Connect with Community</h1>
              <p className="text-muted-foreground">
                Discover talented peers ready to collaborate on exciting projects
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                Filter by Domain
              </Button>
              <Button size="sm">
                View All
              </Button>
            </div>
          </div>

          <div className="max-w-2xl mx-auto space-y-6">
            {communityProfiles.map((profile) => (
              <Card key={profile.id} className="hover:shadow-lg transition-all duration-200 cursor-pointer group w-full">
                <CardContent className="p-6">
                  {/* Profile content same as before */}
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                      {profile.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                          {profile.name}
                        </h3>
                        <Badge variant="outline" className="text-xs">
                          {profile.availability}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{profile.title}</p>
                      <p className="text-xs text-muted-foreground flex items-center mt-1">
                        <span>📍 {profile.location} • {profile.experience} experience</span>
                      </p>
                      <p className="text-xs text-primary mt-1">
                        Focus: {profile.currentFocus}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                      {profile.description}
                    </p>
                    <p className="text-xs text-muted-foreground italic">
                      "{profile.bio}"
                    </p>
                  </div>

                  {/* Skills */}
                  <div className="mb-4">
                    <h4 className="text-xs font-medium text-muted-foreground mb-2">SKILLS</h4>
                    <div className="flex flex-wrap gap-1">
                      {profile.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Communities */}
                  <div className="mb-4">
                    <h4 className="text-xs font-medium text-muted-foreground mb-2">ACTIVE COMMUNITIES</h4>
                    <div className="space-y-2">
                      {profile.communities.map((community, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-md">
                          <div>
                            <div className="text-xs font-medium">{community.name}</div>
                            <div className="text-xs text-muted-foreground">{community.role}</div>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {community.members} members
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mb-4 grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-sm font-semibold">{profile.projects}</div>
                      <div className="text-xs text-muted-foreground">Projects</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{profile.connections}</div>
                      <div className="text-xs text-muted-foreground">Connections</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{profile.communities.length}</div>
                      <div className="text-xs text-muted-foreground">Communities</div>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button size="sm" className="flex-1">
                      Connect
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setViewingProfile(profile.id)}
                    >
                      View Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      );
    } else if (activeTab === "discover") {
      return (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">Discover</h2>
            <p className="text-muted-foreground">
              Get inspired by verified professionals sharing their journey, work culture, and collaborative projects you can join
            </p>
          </div>
          <DiscoverFeed selectedDomain={selectedDomain} />
        </div>
      );
    } else if (activeTab === "community") {
      return (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">Community Hub</h1>
              <p className="text-muted-foreground">
                Connect with like-minded learners and join active communities in your domains
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Search className="w-4 h-4 mr-2" />
                Browse All
              </Button>
              <Button size="sm">
                <Users className="w-4 h-4 mr-2" />
                Create Community
              </Button>
            </div>
          </div>

          {/* Your Communities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-primary" />
                <span>Your Communities</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {userDomains?.map((domain, index) => (
                  <Card key={domain.id} className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className={`w-10 h-10 ${domain.color} rounded-lg flex items-center justify-center`}>
                          <domain.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                            {domain.name} Hub
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {Math.floor(Math.random() * 5000) + 1000} members
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">
                        Connect with {domain.name.toLowerCase()} enthusiasts and share knowledge
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">
                          Active
                        </Badge>
                        <Button variant="ghost" size="sm" className="text-xs">
                          View Hub
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )) || (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Complete onboarding to join communities related to your domains!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Trending Communities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                <span>Trending Communities</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "AI/ML Researchers", members: "12.3k", growth: "+24%", color: "bg-purple-500", icon: Database },
                  { name: "React Developers", members: "8.7k", growth: "+18%", color: "bg-blue-500", icon: Code },
                  { name: "Content Creators", members: "6.2k", growth: "+32%", color: "bg-pink-500", icon: Camera },
                  { name: "Startup Founders", members: "4.1k", growth: "+15%", color: "bg-yellow-500", icon: Briefcase },
                  { name: "Food Bloggers", members: "3.8k", growth: "+28%", color: "bg-orange-500", icon: Utensils },
                  { name: "Travel Enthusiasts", members: "5.4k", growth: "+21%", color: "bg-emerald-500", icon: Plane }
                ].map((community, index) => (
                  <Card key={index} className="hover:shadow-lg transition-all duration-200 cursor-pointer group">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className={`w-10 h-10 ${community.color} rounded-lg flex items-center justify-center`}>
                          <community.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                            {community.name}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {community.members} members
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs text-green-600">
                          {community.growth} this week
                        </Badge>
                        <Button variant="ghost" size="sm" className="text-xs">
                          Join
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Community Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-green-500" />
                <span>Upcoming Community Events</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    title: "Web3 Developer Meetup",
                    community: "Blockchain Developers",
                    date: "Tomorrow 7:00 PM",
                    attendees: 245,
                    type: "Virtual"
                  },
                  {
                    title: "AI Ethics Discussion",
                    community: "AI/ML Researchers",
                    date: "Friday 6:00 PM",
                    attendees: 180,
                    type: "Hybrid"
                  },
                  {
                    title: "Content Creation Workshop",
                    community: "Content Creators",
                    date: "Saturday 2:00 PM",
                    attendees: 320,
                    type: "Virtual"
                  }
                ].map((event, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                    <div>
                      <h4 className="font-medium text-sm">{event.title}</h4>
                      <p className="text-xs text-muted-foreground">
                        {event.community} • {event.date} • {event.attendees} attending
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        {event.type}
                      </Badge>
                      <Button variant="ghost" size="sm" className="text-xs">
                        Join Event
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      );
    } else if (activeTab === "settings") {
      return (
        <div className="space-y-6">
          <h1 className="text-2xl sm:text-3xl font-bold">Settings</h1>
          <div className="max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Name</label>
                  <p className="text-sm text-muted-foreground">{user.name}</p>
                </div>
                <div className="pt-4 border-t space-y-3">
                  <Button variant="outline" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Account Settings
                  </Button>
                  <Button variant="destructive" className="w-full">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Enhanced Top Navigation */}
      <nav className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold hidden sm:block">Dominic</span>
            </Link>

            {/* Main Navigation - Hidden on mobile */}
            <div className="hidden lg:flex items-center space-x-6">
              <button
                onClick={() => {
                  setActiveTab("profile");
                  setActiveVerticalNav("profile");
                }}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  activeTab === "profile" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <User className="w-4 h-4" />
                <span>Profile</span>
              </button>
              
              <button
                onClick={() => {
                  setActiveTab("connect");
                  setActiveVerticalNav("connect");
                }}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  activeTab === "connect" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Connect</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("discover");
                  setActiveVerticalNav("discover");
                }}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  activeTab === "discover" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Search className="w-4 h-4" />
                <span>Discover</span>
              </button>
              
              <button
                onClick={() => {
                  setActiveTab("community");
                  setActiveVerticalNav("community");
                }}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                  activeTab === "community" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Community</span>
              </button>
            </div>

            {/* Right Side - Domain Switcher and User */}
            <div className="flex items-center space-x-4">
              {/* Domain Switcher Logo - Desktop */}
              {userDomains && userDomains.length > 0 && (
                <div className="hidden md:block relative group">
                  {/* Logo that shows on hover */}
                  <div className="flex items-center space-x-2 px-3 py-2 bg-primary/10 border border-primary/30 rounded-lg cursor-pointer transition-all duration-200 group-hover:bg-primary/20 group-hover:border-primary/50">
                    <div className={`w-3 h-3 rounded-full ${getCurrentDomain().color} animate-pulse`}></div>
                    <div className="text-xs font-mono font-semibold text-primary">
                      {getCurrentDomain().name.split(' ').map(word => word[0]).join('')}
                    </div>
                    <div className="text-xs text-muted-foreground hidden group-hover:block transition-all duration-200">
                      Switch Domain
                    </div>
                  </div>

                  {/* Dropdown that appears on hover - Fixed positioning */}
                  <div className="absolute top-full right-0 mt-2 w-72 bg-background/95 backdrop-blur-sm border border-primary/20 rounded-lg overflow-hidden z-[60] shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto">
                    <div className="p-3 border-b border-primary/10">
                      <div className="text-sm font-semibold text-primary">Switch Domain</div>
                      <div className="text-xs text-muted-foreground">Choose your active learning domain</div>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {userDomains.map((domain, index) => (
                        <button
                          key={domain.id}
                          onClick={() => {
                            setSelectedDomain(domain.id);
                          }}
                          className={`w-full p-3 text-left hover:bg-primary/10 transition-all duration-200 border-b border-primary/5 last:border-b-0 ${
                            selectedDomain === domain.id ? 'bg-primary/15' : ''
                          } transform hover:scale-[1.02]`}
                          style={{
                            animationDelay: `${index * 50}ms`,
                            transform: 'translateZ(0)' // Force hardware acceleration
                          }}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 rounded-full ${domain.color} ${selectedDomain === domain.id ? 'animate-pulse' : ''} flex items-center justify-center`}>
                              <domain.icon className="w-2 h-2 text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-sm">{domain.name}</div>
                              <div className="text-xs text-muted-foreground">{domain.progress}% complete</div>
                              {userOnboardingData && (
                                <div className="text-xs text-primary mt-1">
                                  Skills: {userOnboardingData.skills?.slice(0, 2).join(', ') || 'None'}
                                </div>
                              )}
                            </div>
                            {selectedDomain === domain.id && (
                              <div className="ml-auto flex items-center space-x-1">
                                <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>
                                <CheckCircle className="w-4 h-4 text-primary" />
                              </div>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Mobile Menu Button */}
              <div className="lg:hidden">
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="flex items-center space-x-2 px-3 py-2 bg-muted/50 rounded-lg"
                >
                  {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </div>

              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>

              {/* User Avatar Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-2 p-1 rounded-full hover:bg-muted/50 transition-all duration-200"
                >
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary text-white text-sm">
                      {user.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <ChevronDown className={`w-3 h-3 text-muted-foreground transition-transform duration-200 ${userDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {userDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-background/95 backdrop-blur-sm border border-primary/20 rounded-lg overflow-hidden z-[60] shadow-2xl animate-in slide-in-from-top-2 duration-300">
                    {/* User Info Header */}
                    <div className="p-4 border-b border-primary/10">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-primary text-white">
                            {user.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-sm">{user.name}</div>
                          <div className="text-xs text-muted-foreground">{user.email}</div>
                          {userOnboardingData && (
                            <div className="text-xs text-primary mt-1">
                              {userOnboardingData.experience} • {userOnboardingData.domains?.length || 0} domains
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="p-2">
                      <Link
                        to="/profile"
                        onClick={() => setUserDropdownOpen(false)}
                        className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-primary/10 rounded-lg transition-colors duration-200"
                      >
                        <User className="w-4 h-4 text-primary" />
                        <span className="text-sm">View Profile</span>
                      </Link>

                      <button
                        onClick={() => {
                          setActiveTab("settings");
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-primary/10 rounded-lg transition-colors duration-200"
                      >
                        <Settings className="w-4 h-4 text-primary" />
                        <span className="text-sm">Account Settings</span>
                      </button>

                      <div className="border-t border-primary/10 my-2"></div>

                      <button
                        className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-destructive/10 rounded-lg transition-colors duration-200 text-destructive"
                      >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Click outside to close */}
                {userDropdownOpen && (
                  <div
                    className="fixed inset-0 z-[55]"
                    onClick={() => setUserDropdownOpen(false)}
                  ></div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t bg-background/95 backdrop-blur-sm mt-4">
              <div className="px-4 py-4 space-y-4">
                {/* Domain Selection for Mobile */}
                <div className="space-y-2">
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Select Domain
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {userDomains?.map((domain) => (
                      <button
                        key={domain.id}
                        onClick={() => {
                          setSelectedDomain(domain.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`p-3 text-left hover:bg-primary/10 rounded-lg border transition-all duration-200 ${
                          selectedDomain === domain.id ? 'bg-primary/20 border-primary/40' : 'border-border'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${domain.color} ${selectedDomain === domain.id ? 'animate-pulse' : ''}`}></div>
                          <div>
                            <div className="font-medium text-sm">{domain.name}</div>
                            <div className="text-xs text-muted-foreground">{domain.progress}% complete</div>
                            {userOnboardingData && (
                              <div className="text-xs text-muted-foreground mt-1">
                                {userOnboardingData.experience ? `${userOnboardingData.experience} level` : ''}
                                {userOnboardingData.leetcodeRank && ` • LeetCode: ${userOnboardingData.leetcodeRank}`}
                                {userOnboardingData.gfgRank && ` • GFG: ${userOnboardingData.gfgRank}`}
                              </div>
                            )}
                          </div>
                        </div>
                      </button>
                    )) || (
                      <div className="text-center text-muted-foreground p-4">
                        <p className="text-sm">Complete onboarding to see your domains</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Navigation for Mobile */}
                <div className="border-t pt-4">
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    Navigation
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setActiveTab("profile");
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center space-x-2 p-3 rounded-lg transition-colors ${
                        activeTab === "profile" ? "bg-primary/10 text-primary" : "hover:bg-muted"
                      }`}
                    >
                      <User className="w-4 h-4" />
                      <span className="text-sm">Profile</span>
                    </button>
                    
                    <button
                      onClick={() => {
                        setActiveTab("connect");
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center space-x-2 p-3 rounded-lg transition-colors ${
                        activeTab === "connect" ? "bg-primary/10 text-primary" : "hover:bg-muted"
                      }`}
                    >
                      <Users className="w-4 h-4" />
                      <span className="text-sm">Connect</span>
                    </button>
                    
                    <button
                      onClick={() => {
                        setActiveTab("discover");
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center space-x-2 p-3 rounded-lg transition-colors ${
                        activeTab === "discover" ? "bg-primary/10 text-primary" : "hover:bg-muted"
                      }`}
                    >
                      <Search className="w-4 h-4" />
                      <span className="text-sm">Discover</span>
                    </button>
                    
                    <button
                      onClick={() => {
                        setActiveTab("community");
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center space-x-2 p-3 rounded-lg transition-colors ${
                        activeTab === "community" ? "bg-primary/10 text-primary" : "hover:bg-muted"
                      }`}
                    >
                      <Users className="w-4 h-4" />
                      <span className="text-sm">Community</span>
                    </button>

                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content - Full Width */}
      <div className="w-full">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {renderMainContent()}
        </div>
      </div>

      {/* User Profile Modal */}
      {viewingProfile && (
        <UserProfileView
          profile={communityProfiles.find(p => p.id === viewingProfile) || null}
          onClose={() => setViewingProfile(null)}
        />
      )}
    </div>
  );
}
