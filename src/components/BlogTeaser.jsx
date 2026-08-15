"use client";

import { normalizeImageUrl } from '@/utils/urlNormalizer';
import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function BlogTeaser() {
  const router = useRouter();

  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const handleExploreClick = () => {
    router.push('/blog');
  };

  const createSlug = (title = "") =>
    title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .trim();

  const handleBlogClick = (post) => {
    const slug = post.slug || createSlug(post.title);
    router.push(`/blog/${slug}`);
  };

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5001/api';
        const response = await fetch(`${baseUrl}/blogs?status=published&limit=3`, {
          headers: { 'Content-Type': 'application/json' }
        });

        if (!response.ok) return;

        const result = await response.json();
        if (result.success && Array.isArray(result.data?.blogs)) {
          setPosts(result.data.blogs.slice(0, 3));
        }
      } catch (error) {
        console.error('Error fetching latest blogs:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadBlogs();
  }, []);

  return (
    <section className="w-full bg-[#F8FAFF] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header - Unified HeMatters Design */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div className="flex flex-col items-center md:items-start text-center md:text-left mb-8 md:mb-0">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#2B59FF]"></div>
              <span className="text-gray-600 font-bold text-xs md:text-sm tracking-tight uppercase">Our Blog</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[48px] font-bold text-gray-900 tracking-tight leading-tight max-w-2xl">
              Parenting Tips & Mental Health Guidance
            </h2>
          </div>
          
          <div className="hidden md:flex">
            <button
              type="button"
              onClick={handleExploreClick}
              className="bg-[#2B59FF] text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
            >
              Explore all articles
            </button>
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div className="blog-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post, index) => {
            const imageSrc = normalizeImageUrl(post.featured_image_url || post.src);
            const author = post.author_name || post.author || "HeMatters Team";
            const date = post.published_at || post.created_at || post.date || '';
            const altText = post.alt || post.title || "Blog cover image";
            const isFirstImage = index === 0;

            return (
              <article 
                key={post.id || post.slug || post.title} 
                className="bg-white rounded-[24px] border border-blue-50 p-6 flex flex-col group cursor-pointer hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
                onClick={() => handleBlogClick(post)}
                tabIndex={0}
                role="link"
              >
                {/* Image Container */}
                {imageSrc && (
                  <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[18px] mb-6">
                    <Image
                      src={imageSrc}
                      alt={altText}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      priority={isFirstImage}
                    />
                  </div>
                )}
                
                {/* Meta Info */}
                <div className="flex items-center gap-2 text-[#2B59FF] text-[10px] md:text-xs font-bold uppercase tracking-wider mb-3">
                  <span>{author}</span>
                  <span className="w-1 h-1 rounded-full bg-blue-200"></span>
                  <span className="text-gray-400">{date ? new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold text-gray-900 leading-snug group-hover:text-[#2B59FF] transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Read More Link */}
                <div className="mt-6 flex items-center gap-2 text-[#2B59FF] font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  Read Article
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile: View All Button */}
        <div className="mt-12 flex justify-center md:hidden">
          <button
            type="button"
            onClick={handleExploreClick}
            className="bg-[#2B59FF] text-white px-8 py-3.5 rounded-full font-bold text-sm w-full shadow-lg shadow-blue-100"
          >
            Explore all articles
          </button>
        </div>
      </div>
    </section>
  );
}
