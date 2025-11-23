export const CATEGORIES = [
    { value: 'Entertainment', icon: '🎬', color: 'from-purple-500 to-pink-500' },
    { value: 'Technology', icon: '💻', color: 'from-blue-500 to-cyan-500' },
    { value: 'Sports', icon: '⚽', color: 'from-green-500 to-emerald-500' },
    { value: 'Business', icon: '💼', color: 'from-orange-500 to-amber-500' },
    { value: 'Health', icon: '🏥', color: 'from-red-500 to-rose-500' },
    { value: 'Science', icon: '🔬', color: 'from-indigo-500 to-purple-500' }
];

export const END_POINT="blogs" 

export const mockBlogs = [
    {
        id: 1,
        category: 'Technology',
        title: 'The Future of Artificial Intelligence in 2025',
        blogger_name: 'Sarah Johnson',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop',
        description: 'Explore how AI is revolutionizing industries and shaping our future. From machine learning to neural networks, discover the latest breakthroughs that are changing the way we live and work. Artificial Intelligence has become an integral part of our daily lives, from voice assistants to recommendation systems. As we move forward, the potential applications seem limitless.',
        date: new Date('2024-11-20').toISOString()
    },
    {
        id: 2,
        category: 'Sports',
        title: 'Breaking Records: The Ultimate Guide to Marathon Training',
        blogger_name: 'Mike Peterson',
        image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&auto=format&fit=crop',
        description: 'Learn from professional athletes about the best training techniques, nutrition plans, and mental preparation strategies to excel in your next marathon. Whether you\'re a beginner or an experienced runner, this comprehensive guide covers everything from building endurance to race day strategies.',
        date: new Date('2024-11-18').toISOString()
    },
    {
        id: 3,
        category: 'Health',
        title: 'Mindfulness and Mental Wellness in the Modern Age',
        blogger_name: 'Dr. Emily Chen',
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop',
        description: 'Discover evidence-based mindfulness practices that can improve your mental health, reduce stress, and enhance overall well-being in our fast-paced world. In today\'s constantly connected society, taking time for mental wellness is more important than ever. Learn practical techniques you can incorporate into your daily routine.',
        date: new Date('2024-11-15').toISOString()
    },
    {
        id: 4,
        category: 'Business',
        title: 'Startup Success: Building Your Business from Ground Up',
        blogger_name: 'Alex Rivera',
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop',
        description: 'Navigate the challenging world of entrepreneurship with insider tips on funding, team building, and scaling your startup. Learn from successful founders who have built thriving businesses from scratch.',
        date: new Date('2024-11-22').toISOString()
    },
    {
        id: 5,
        category: 'Entertainment',
        title: 'The Evolution of Streaming: How We Watch Content Today',
        blogger_name: 'Jessica Martinez',
        image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&auto=format&fit=crop',
        description: 'From Netflix to emerging platforms, explore how streaming services have transformed the entertainment industry. Discover what the future holds for content creation and consumption.',
        date: new Date('2024-11-19').toISOString()
    },
    {
        id: 6,
        category: 'Science',
        title: 'Climate Change Solutions: Innovation for a Sustainable Future',
        blogger_name: 'Prof. David Kim',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop',
        description: 'Explore cutting-edge technologies and scientific breakthroughs that are helping combat climate change. From renewable energy to carbon capture, discover the innovations shaping our planet\'s future.',
        date: new Date('2024-11-21').toISOString()
    }
];