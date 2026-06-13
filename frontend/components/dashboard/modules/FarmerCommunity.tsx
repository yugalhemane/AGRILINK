'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  MessageSquare, 
  ThumbsUp, 
  Share2, 
  Send, 
  Image, 
  Sparkles,
  Award,
  Globe
} from 'lucide-react';
import { toast } from 'sonner';

interface ForumPost {
  id: string;
  author: string;
  region: string;
  role: 'farmer' | 'expert' | 'dealer';
  category: 'health' | 'market' | 'machinery' | 'general';
  content: string;
  likes: number;
  liked: boolean;
  comments: Array<{ author: string; text: string; time: string }>;
  time: string;
}

const MOCK_POSTS: ForumPost[] = [
  {
    id: 'post-1',
    author: 'Sukhdev Singh',
    region: 'Amritsar, Punjab',
    role: 'farmer',
    category: 'health',
    content: 'Yellow rust symptoms detected on early-sown HD 3086 wheat crops. Checked on the AI Crop Doctor, it recommends triazole spray. Is anyone else in Punjab seeing linear yellow pustules?',
    likes: 24,
    liked: false,
    comments: [
      { author: 'Dr. Ramesh Kumar', text: 'Sukhdev, yes. High humidity from last week has triggered spores. Apply Propiconazole 25% EC at 200 ml per acre immediately.', time: '2h ago' }
    ],
    time: '4h ago'
  },
  {
    id: 'post-2',
    author: 'Anwar Khan',
    region: 'Bhopal, MP',
    role: 'expert',
    category: 'general',
    content: 'Friendly reminder to all farmers: Do not apply chemical weedicides immediately after composting. Give organic microbial cultures at least 10 days to adapt to the soil ecosystem.',
    likes: 42,
    liked: false,
    comments: [],
    time: '6h ago'
  },
  {
    id: 'post-3',
    author: 'Ganesh Shinde',
    region: 'Nashik, Maharashtra',
    role: 'farmer',
    category: 'market',
    content: 'Lasalgaon Onion market avg modal price closed at ₹1,950 today, showing a drop. AI Market forecast suggests holding stock since arrivals are slowing. Sowing acreage is down in surrounding villages.',
    likes: 18,
    liked: false,
    comments: [
      { author: 'Vikram Seth', text: 'I am holding my crop in storage. Expecting ₹2,200 by mid-month.', time: '1h ago' }
    ],
    time: 'Yesterday'
  }
];

const FarmerCommunity = () => {
  const [posts, setPosts] = useState<ForumPost[]>(MOCK_POSTS);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [newPostText, setNewPostText] = useState('');
  const [postCategory, setPostCategory] = useState<'health' | 'market' | 'machinery' | 'general'>('general');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.liked ? post.likes - 1 : post.likes + 1,
          liked: !post.liked
        };
      }
      return post;
    }));
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const newPost: ForumPost = {
      id: Date.now().toString(),
      author: 'Farmer Yugal',
      region: 'Indore, MP',
      role: 'farmer',
      category: postCategory,
      content: newPostText,
      likes: 0,
      liked: false,
      comments: [],
      time: 'Just now'
    };

    setPosts(prev => [newPost, ...prev]);
    setNewPostText('');
    toast.success("Community update published!");
  };

  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId];
    if (!text || !text.trim()) return;

    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [
            ...post.comments,
            { author: 'Farmer Yugal', text, time: 'Just now' }
          ]
        };
      }
      return post;
    }));

    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
    toast.success("Reply added!");
  };

  const filteredPosts = posts.filter(post => 
    activeCategory === 'all' || post.category === activeCategory
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Header Info Panel */}
      <div className="glass-card p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-outline-variant/20">
        <div>
          <h1 className="font-outfit text-2xl font-bold text-white flex items-center gap-2">
            <Users className="h-7 w-7 text-[#68dba9] animate-pulse" />
            Farmer Community Platform
          </h1>
          <p className="text-on-surface-variant text-xs mt-1">
            Discuss crop management, share machine rentals, track local yields, and get help from neighbor farmers and experts.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left column: Post Form & Community Feed */}
        <div className="lg:col-span-8 space-y-6">
          {/* Create Post Card */}
          <div className="glass-card rounded-3xl border border-outline-variant/20 p-5">
            <form onSubmit={handleCreatePost} className="space-y-4">
              <div className="flex gap-3">
                <div className="h-9 w-9 rounded-xl bg-[#68dba9]/10 text-[#68dba9] border border-[#68dba9]/20 flex items-center justify-center text-xs font-bold shrink-0 font-outfit">
                  FY
                </div>
                <textarea
                  placeholder="Share a crop update, request advice, or post machine availability..."
                  value={newPostText}
                  onChange={(e) => setNewPostText(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] rounded-xl px-4 py-3 text-xs focus:outline-none transition-all h-20 resize-none text-white placeholder:text-on-surface-variant/40 font-inter"
                />
              </div>

              <div className="flex items-center justify-between border-t border-outline-variant/15 pt-3.5 shrink-0 font-inter text-xs">
                <div className="flex items-center gap-2">
                  <select 
                    value={postCategory}
                    onChange={(e: any) => setPostCategory(e.target.value)}
                    className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-[10px] font-bold text-white focus:outline-none cursor-pointer"
                  >
                    <option value="general" className="bg-[#10131c]">General Discussions</option>
                    <option value="health" className="bg-[#10131c]">Crop Health & Disease</option>
                    <option value="market" className="bg-[#10131c]">Market Rates</option>
                    <option value="machinery" className="bg-[#10131c]">Machinery & Rentals</option>
                  </select>
                  <button 
                    type="button" 
                    onClick={() => toast.info("Image upload opened...")}
                    className="p-2 text-on-surface-variant hover:text-[#68dba9] hover:bg-surface-container-high/40 rounded-xl border border-transparent hover:border-outline-variant/20 transition-all"
                  >
                    <Image className="h-4 w-4" />
                  </button>
                </div>

                <button 
                  type="submit" 
                  className="bg-[#68dba9] hover:opacity-90 text-[#003825] text-[10px] font-outfit font-bold h-9 px-4 rounded-xl flex items-center gap-1.5 transition-all hover:scale-105"
                >
                  <Send className="h-3 w-3" /> Post Update
                </button>
              </div>
            </form>
          </div>

          {/* Category Feed Filter Tabs */}
          <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
            {[
              { id: 'all', label: 'All Updates' },
              { id: 'health', label: 'Crop Pathology' },
              { id: 'market', label: 'Market Prices' },
              { id: 'machinery', label: 'Machinery & Tools' },
              { id: 'general', label: 'General Topics' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`text-[9px] font-bold px-4 py-2 rounded-xl border capitalize shrink-0 transition-all ${
                  activeCategory === tab.id
                    ? 'bg-[#68dba9] text-[#003825] border-[#68dba9] shadow-md'
                    : 'bg-surface-container-low text-on-surface-variant border-outline-variant/20 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Posts Feed list */}
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <div key={post.id} className="glass-card border border-outline-variant/20 rounded-3xl p-5 space-y-4 font-inter text-xs">
                {/* Author Info */}
                <div className="flex items-center justify-between border-b border-outline-variant/15 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-surface-container-high border border-outline-variant/25 flex items-center justify-center text-xs font-bold text-[#68dba9]">
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-xs flex items-center gap-1.5 leading-snug">
                        {post.author}
                        {post.role === 'expert' && (
                          <span className="inline-flex items-center gap-0.5 text-[8px] font-bold text-[#8083ff] bg-[#8083ff]/10 border border-[#8083ff]/20 px-1.5 py-0.5 rounded-md uppercase tracking-wider">
                            <Award className="h-2.5 w-2.5" /> Advisor Expert
                          </span>
                        )}
                      </h4>
                      <p className="text-[9px] text-on-surface-variant mt-0.5">{post.region} • {post.time}</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-surface-container text-[#68dba9] border border-outline-variant/20 capitalize">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <p className="text-white leading-relaxed font-medium">
                  {post.content}
                </p>

                {/* Actions */}
                <div className="flex items-center gap-4 text-on-surface-variant text-[10px] border-t border-b border-outline-variant/15 py-2.5 shrink-0">
                  <button 
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1 hover:text-[#68dba9] transition-colors ${
                      post.liked ? 'text-[#68dba9] font-bold' : ''
                    }`}
                  >
                    <ThumbsUp className={`h-3.5 w-3.5 ${post.liked ? 'fill-[#68dba9]' : ''}`} />
                    <span>{post.likes} Likes</span>
                  </button>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>{post.comments.length} Comments</span>
                  </span>
                  <button 
                    onClick={() => toast.info("Share links prepared.")}
                    className="flex items-center gap-1 hover:text-[#68dba9] transition-colors ml-auto"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Share</span>
                  </button>
                </div>

                {/* Comments section */}
                {post.comments.length > 0 && (
                  <div className="space-y-3 bg-surface-container-low/30 p-3.5 rounded-2xl border border-outline-variant/10">
                    {post.comments.map((comm, cidx) => (
                      <div key={cidx} className="text-xs leading-relaxed">
                        <div className="flex justify-between font-bold text-[10px] text-white">
                          <span>{comm.author}</span>
                          <span className="text-on-surface-variant font-normal">{comm.time}</span>
                        </div>
                        <p className="text-on-surface-variant mt-1 leading-snug font-medium">{comm.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Comment input form */}
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="text"
                    placeholder="Write a comment reply..."
                    value={commentInputs[post.id] || ''}
                    onChange={(e) => setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))}
                    className="flex-grow bg-surface-container-low border border-outline-variant/30 focus:border-[#68dba9] rounded-xl px-3 h-9 text-xs focus:outline-none text-white placeholder:text-on-surface-variant/40"
                  />
                  <button 
                    onClick={() => handleAddComment(post.id)}
                    className="bg-[#68dba9] hover:opacity-90 text-[#003825] rounded-xl h-9 px-3.5 font-outfit font-bold"
                  >
                    Reply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: General Guidelines & Widgets */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card rounded-3xl border border-outline-variant/20 p-5 leading-relaxed text-xs">
            <h3 className="font-outfit text-base font-bold text-white flex items-center gap-2 mb-3 border-b border-outline-variant/15 pb-2">
              <Globe className="h-4.5 w-4.5 text-[#68dba9]" />
              Academy Guidelines
            </h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li className="flex gap-2">
                <span className="text-[#68dba9] font-bold">•</span>
                <span>Treat all farmers, dealers, and pathologists with respect.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#68dba9] font-bold">•</span>
                <span>Do not post spam ads, political content, or unverified pesticide sellers.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#68dba9] font-bold">•</span>
                <span>Help neighbors by replying with organic pest controls if you have successfully resolved them on your farm.</span>
              </li>
            </ul>
          </div>

          <div className="glass-card rounded-3xl border border-[#68dba9]/20 p-5 bg-gradient-to-br from-[#25a475]/10 to-[#0b0e17]/80 relative overflow-hidden group">
            <div className="absolute inset-0 ai-shimmer opacity-[0.03]"></div>
            <div className="absolute right-[-20px] bottom-[-20px] opacity-5 transform group-hover:scale-110 transition-transform duration-500">
              <Sparkles className="h-40 w-40 text-white" />
            </div>
            
            <h3 className="font-outfit text-base font-bold text-white mb-2">Outbreak Warning Alert</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Recent data points indicate an increase in cotton bollworm diagnoses in rural Indore. Check your cotton plants daily. Use Crop Doctor to scan early spots.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerCommunity;
