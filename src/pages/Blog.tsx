import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      slug: 'prevent-break-ins-ontario',
      title: 'Top 5 Ways to Prevent Break-Ins in Ontario',
      excerpt: 'Discover the most effective physical security measures that Ontario homeowners can implement to deter burglars and protect their families.',
      coverImage: 'https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Prevention',
      author: 'HavenGuard Team',
      publishDate: '2024-01-15',
      readTime: '5 min read'
    },
    {
      slug: 'door-kick-ins-frame-failure',
      title: 'Door Kick-Ins: Why the Frame Fails (and how to fix it)',
      excerpt: 'Understanding the weak points in standard door installations and the reinforcement techniques that make kick-ins nearly impossible.',
      coverImage: 'https://images.pexels.com/photos/1020320/pexels-photo-1020320.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Technical',
      author: 'HavenGuard Team',
      publishDate: '2024-01-10',
      readTime: '7 min read'
    },
    {
      slug: 'security-window-film-guide',
      title: 'Security Window Film: What Homeowners Should Know',
      excerpt: 'A comprehensive guide to window security film options, installation benefits, and realistic expectations for glass protection.',
      coverImage: 'https://images.pexels.com/photos/1000084/pexels-photo-1000084.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Products',
      author: 'HavenGuard Team',
      publishDate: '2024-01-05',
      readTime: '6 min read'
    }
  ];

  const categories = ['All', 'Prevention', 'Technical', 'Products', 'Security Tips'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-ethnocentric text-[#678FBB] mb-6">
            Security Resources & Blog
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Expert insights on home security, prevention strategies, and product guides to help Ontario homeowners make informed decisions.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  index === 0
                    ? 'bg-[#678FBB] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-[#678FBB] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                <div className="relative">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#F3B21A] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h2 className="text-xl font-bold text-[#556478] mb-3 line-clamp-2">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <span className="font-medium">{post.readTime}</span>
                  </div>
                  
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center text-[#678FBB] font-semibold hover:text-[#5A7BA8] transition-colors"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-[#678FBB] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-ethnocentric mb-6">
            Stay Informed on Home Security
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get monthly tips and updates on the latest security trends and products
          </p>
          
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F3B21A]"
            />
            <button className="bg-[#F3B21A] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#E5A519] transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
          
          <p className="text-sm opacity-75 mt-4">
            No spam, unsubscribe anytime. Your privacy is protected.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Blog;