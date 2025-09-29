import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react';

const BlogPost = () => {
  const { slug } = useParams();

  // This would typically fetch the blog post based on the slug
  const post = {
    title: 'Top 5 Ways to Prevent Break-Ins in Ontario',
    excerpt: 'Discover the most effective physical security measures that Ontario homeowners can implement to deter burglars and protect their families.',
    coverImage: 'https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Prevention',
    author: 'HavenGuard Team',
    publishDate: '2024-01-15',
    readTime: '5 min read',
    content: `
      <p>Home break-ins are unfortunately common in Ontario, but the good news is that most burglars are opportunistic and will move on when faced with obvious security measures. Here are the five most effective ways to prevent break-ins, based on our experience protecting hundreds of Ontario homes.</p>

      <h2>1. Reinforce Your Door Frames</h2>
      <p>The weakest point of most doors isn't the lock—it's the frame. Standard door frames use short screws that barely grip the door frame, making kick-ins surprisingly easy. A proper door reinforcement kit addresses this vulnerability by:</p>
      <ul>
        <li>Installing longer screws that reach the wall studs</li>
        <li>Adding strike plate reinforcement</li>
        <li>Strengthening hinge connections</li>
        <li>Creating multiple points of failure for would-be intruders</li>
      </ul>

      <h2>2. Apply Security Film to Windows</h2>
      <p>Windows are another common entry point, especially basement and main-floor windows that are easily accessible. Security window film won't make your windows unbreakable, but it will:</p>
      <ul>
        <li>Hold glass fragments together when broken</li>
        <li>Require multiple impacts to create an opening</li>
        <li>Make significantly more noise during attempted entry</li>
        <li>Buy precious time for alarms to sound or neighbors to notice</li>
      </ul>

      <h2>3. Install Motion-Activated Lighting</h2>
      <p>Burglars hate being seen, and nothing ruins stealth like sudden bright lights. Strategic placement of motion-activated floodlights can:</p>
      <ul>
        <li>Illuminate all potential entry points</li>
        <li>Alert neighbors to unusual activity</li>
        <li>Create obvious signs that your home is protected</li>
        <li>Work even during power outages (with battery backup)</li>
      </ul>

      <h2>4. Create Obvious Visual Deterrents</h2>
      <p>Sometimes the most effective security is the kind that prevents attempts in the first place. Visible security measures include:</p>
      <ul>
        <li>Professional security signage</li>
        <li>Decals indicating alarm systems</li>
        <li>Visible cameras (even dummy ones can be effective)</li>
        <li>Well-maintained landscaping that eliminates hiding spots</li>
      </ul>

      <h2>5. Secure Secondary Entry Points</h2>
      <p>Don't forget about patio doors, garage entries, and basement access points. These areas often receive less attention but can be just as vulnerable:</p>
      <ul>
        <li>Install security bars on sliding doors</li>
        <li>Reinforce garage door connections</li>
        <li>Add window well covers to basement windows</li>
        <li>Ensure all entry points have adequate lighting</li>
      </ul>

      <h2>The Layer Security Approach</h2>
      <p>The most effective home security uses multiple layers of protection. Each layer doesn't need to be perfect—it just needs to make your home a less attractive target than your neighbor's. When combined, these five strategies create a comprehensive security system that works 24/7 without monthly fees.</p>

      <p>Remember, the goal isn't to create an impenetrable fortress. It's to make breaking into your home obviously more trouble than it's worth.</p>
    `
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="py-8 border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center text-[#678FBB] hover:text-[#5A7BA8] transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Link>
          
          <div className="mb-4">
            <span className="bg-[#F3B21A] text-white px-3 py-1 rounded-full text-sm font-semibold">
              {post.category}
            </span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-ethnocentric text-[#678FBB] mb-4">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{new Date(post.publishDate).toLocaleDateString()}</span>
              </div>
              <span className="font-medium">{post.readTime}</span>
            </div>
            
            <button className="flex items-center space-x-1 text-[#678FBB] hover:text-[#5A7BA8] transition-colors">
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-64 sm:h-80 object-cover rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* Article Content */}
      <article className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 mb-8 font-medium">
              {post.excerpt}
            </p>
            
            <div 
              className="prose-headings:font-ethnocentric prose-headings:text-[#678FBB] prose-a:text-[#678FBB] prose-a:no-underline hover:prose-a:text-[#5A7BA8]"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </div>
      </article>

      {/* CTA Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-ethnocentric text-[#678FBB] mb-6">
            Ready to Protect Your Home?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Get a free security assessment and see which solutions are right for your property
          </p>
          <Link
            to="/contact"
            className="bg-[#678FBB] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#5A7BA8] transition-colors inline-block"
          >
            Book Free Safety Check
          </Link>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-ethnocentric text-[#556478] mb-8 text-center">
            Related Articles
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link to="/blog/door-kick-ins-frame-failure" className="group">
              <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <h4 className="font-bold text-[#556478] mb-2 group-hover:text-[#678FBB] transition-colors">
                  Door Kick-Ins: Why the Frame Fails (and how to fix it)
                </h4>
                <p className="text-gray-600 text-sm">
                  Understanding the weak points in standard door installations and the reinforcement techniques that make kick-ins nearly impossible.
                </p>
              </div>
            </Link>
            
            <Link to="/blog/security-window-film-guide" className="group">
              <div className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <h4 className="font-bold text-[#556478] mb-2 group-hover:text-[#678FBB] transition-colors">
                  Security Window Film: What Homeowners Should Know
                </h4>
                <p className="text-gray-600 text-sm">
                  A comprehensive guide to window security film options, installation benefits, and realistic expectations for glass protection.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;