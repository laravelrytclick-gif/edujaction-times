"use client";
import React, { useState,useEffect } from 'react';



interface Post {
    id: number;
    category: string;
    title: string;
    excerpt: string;
    date: string;
    color: string;
}

export default function BlogPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [ALL_POSTS, setAllPosts] = useState<Post[]>([]);
  
    useEffect(() => {
        
        const fetchPosts = async () => {
            try {
                const response = await fetch('/api/blogs');
                const data = await response.json();
                console.log("dataPro",data.blogs);
                setAllPosts(data.blogs);
            }
            catch (error) {
                console.error("Error fetching posts:", error);
            }

        };
        fetchPosts();
    }, []);

    const filteredPosts = ALL_POSTS.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Navigation */}


            {/* Hero Section */}
            <header className="pt-20 pb-12 px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <h1 className="text-6xl font-extrabold tracking-tight mb-6">
                        Write. Code. <span className="text-primary italic">Repeat.</span>
                    </h1>
                    <p className="text-lg text-[#2D2D2D] mb-8">
                        A collection of technical thoughts, architecture deep-dives, and industry insights. No trackers, no ads, just text.
                    </p>

                    {/* Search Bar */}
                    <div className="relative max-w-md mx-auto">
                        <input
                            type="text"
                            placeholder="Search topics or categories..."
                            className="w-full px-6 py-3 rounded-full border border-card focus:outline-none focus:ring-2 focus:ring-accent transition-all bg-card text-foreground"
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </header>

            {/* Blog List Section */}
            <main className="max-w-6xl mx-auto py-12 px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                    {filteredPosts.length > 0 ? (
                        filteredPosts.map((post) => (
                            <article key={post.id} className="group cursor-pointer">
                                <div className="flex flex-col h-full">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className={`text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded ${post.color}`}>
                                            {post.category}
                                        </span>
                                        <span className="text-xs text-[#2D2D2D] font-medium">{post.date}</span>
                                    </div>

                                    <h2 className="text-3xl font-bold leading-tight mb-4 group-hover:text-primary transition-colors">
                                        {post.title}
                                    </h2>

                                    <p className="text-[#2D2D2D] text-lg leading-relaxed mb-6 flex-grow">
                                        {post.excerpt}
                                    </p>

                                    <div className="flex items-center text-sm font-bold text-primary group-hover:gap-2 transition-all">
                                        READ STORY <span className="ml-1">→</span>
                                    </div>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20">
                            <p className="text-[#2D2D2D] text-xl">No blogs found matching "{searchQuery}"</p>
                        </div>
                    )}
                </div>
            </main>

        </div>
    );
}