"use client";

import { useEffect, useState } from "react";
import { AppSidebar } from "@/components/app-sidebar";

// Utility function to convert title to slug
const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-');
};
import { SectionCards } from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Plus, Edit, Trash2, Save, X, Eye, Calendar, Users, Award, TrendingUp, DollarSign, Globe, Info, BookOpen, GraduationCap, Clock, Heart, MessageCircle, Tag, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { ca } from "zod/v4/locales";
// type Blog = {
//   _id: string;
//   title: string;
//   author: string;
//   status: "Published" | "Draft";
//   date: string;
//   content: string;
//   category: string;
//   tags: string[];
//   views: number;
//   likes: number;
//   comments: number;
//   image: string;
//   excerpt: string;
// };


export default function Page() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-600">Manage your education platform content</p>
              </div>
            </div>

            {/* Custom Tabs */}
            <div className="w-full">
              <div className="border-b border-gray-200 mb-6">
                <nav className="flex space-x-8">
                  {[
                    { id: "dashboard", label: "Dashboard" },
                    { id: "blogs", label: "Blogs" },
                    { id: "colleges", label: "Colleges" },
                    { id: "exams", label: "Exams" },
                    { id: "countries", label: "Countries" }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === tab.id
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="space-y-6">
                {activeTab === "dashboard" && <DashboardContent />}
                {activeTab === "blogs" && <BlogManagement />}
                {activeTab === "colleges" && <CollegeManagement />}
                {activeTab === "exams" && <ExamManagement />}
                {activeTab === "countries" && <CountryManagement />}
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

// Dashboard Content Component
function DashboardContent() {
  return (
    <>
      <SectionCards />
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Quick Stats</h2>
          <p className="text-sm text-gray-600">Overview of your platform performance</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="text-2xl font-bold text-blue-600">1,234</h3>
              <p className="text-sm text-blue-600">Total Students</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="text-2xl font-bold text-green-600">56</h3>
              <p className="text-sm text-green-600">Active Colleges</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <h3 className="text-2xl font-bold text-purple-600">89</h3>
              <p className="text-sm text-purple-600">Published Blogs</p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg">
              <h3 className="text-2xl font-bold text-orange-600">25</h3>
              <p className="text-sm text-orange-600">Countries</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
type Blog = {
  _id: string;
  title: string;
  slug: string;
  body: string;
  image?: string;
  created_at: string;
  is_published: boolean;
  created_by: string;
};
const getToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
};

// Blog Management Component
function BlogManagement() {
  // const [blogs, setBlogs] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);

  // const [blogs, setBlogs] = useState<any[]>([
  //   {
  //     id: 1,
  //     title: "Study Abroad Guide 2024",
  //     author: "Admin",
  //     status: "Published",
  //     date: "2024-01-15",
  //     content: "A comprehensive guide for students planning to study abroad in 2024. This guide covers everything from choosing the right university to visa applications and financial planning.",
  //     category: "Study Abroad",
  //     tags: ["Study Abroad", "Guide", "2024", "Universities"],
  //     views: 1250,
  //     likes: 45,
  //     comments: 12,
  //     image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800",
  //     excerpt: "Everything you need to know about studying abroad in 2024"
  //   },
  //   {
  //     id: 2,
  //     title: "Top Universities in USA",
  //     author: "Admin",
  //     status: "Draft",
  //     date: "2024-01-10",
  //     content: "Discover the top universities in the United States for international students. Learn about admission requirements, tuition fees, and campus life.",
  //     category: "University Rankings",
  //     tags: ["USA", "Universities", "Rankings", "Education"],
  //     views: 890,
  //     likes: 32,
  //     comments: 8,
  //     image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800",
  //     excerpt: "Best universities in the United States for international students"
  //   },
  // ]);
  const [isAddingBlog, setIsAddingBlog] = useState(false);
  const [newBlog, setNewBlog] = useState({ title: "", content: "", category: "" });
  const [editingBlog, setEditingBlog] = useState<number | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editBlogData, setEditBlogData] = useState({ title: "", content: "", category: "" });
  const [viewingBlog, setViewingBlog] = useState<any | null>(null);
  const [isViewing, setIsViewing] = useState(false);
useEffect(() => {
 const fetchBlogs = async () => {
  const token = getToken();

  if (!token) {
    console.error("No auth token found");
    return;
  }

  try {
    const res = await fetch("/api/blogs", {
      headers: {
        Authorization: `Bearer ${token}`, // ✅ REQUIRED
      },
    });

    const data = await res.json();
    setBlogs(Array.isArray(data.blogs) ? data.blogs : []);
  } catch (error) {
    console.error("Failed to fetch blogs", error);
    setBlogs([]);
  }
};


  fetchBlogs();
}, []);
const handleAddBlog = async () => {
  if (!newBlog.title || !newBlog.content) return;

  const token = getToken();
  if (!token) {
    alert("Login required");
    return;
  }

  try {
    const payload = {
      title: newBlog.title,
      slug: slugify(newBlog.title),
      body: newBlog.content,
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800",
    };

    const res = await fetch("/api/blogs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // ✅ REQUIRED
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Failed to create blog");
      return;
    }

    setBlogs((prev) => [data.blog, ...prev]);
    setNewBlog({ title: "", content: "", category: "" });
    setIsAddingBlog(false);
  } catch (error) {
    console.error("Create blog error:", error);
  }
};




  const handleEditClick = (blog: { id: number; title: string; content?: string; category?: string }) => {
    setEditBlogData({
      title: blog.title,
      content: blog.content || "",
      category: blog.category || ""
    });
    setEditingBlog(blog.id);
    setIsEditing(true);
  };

  // const handleUpdateBlog = () => {
  //   setBlogs(blogs.map(blog =>
  //     blog._id === editingBlog
  //       ? { ...blog, ...editBlogData }
  //       : blog
  //   ));
  //   setIsEditing(false);
  //   setEditingBlog(null);
  //   setEditBlogData({ title: "", content: "", category: "" });
  // };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingBlog(null);
    setEditBlogData({ title: "", content: "", category: "" });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Blog Management</h2>
            <p className="text-sm text-gray-600">Manage your blog posts and articles</p>
          </div>
          <button
            onClick={() => setIsAddingBlog(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Blog
          </button>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {isAddingBlog && (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Blog</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="blog-title" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    id="blog-title"
                    value={newBlog.title}
                    onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                    placeholder="Enter blog title"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="blog-category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    id="blog-category"
                    value={newBlog.category}
                    onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select category</option>
                    <option value="study-abroad">Study Abroad</option>
                    <option value="university">University</option>
                    <option value="exam">Exam</option>
                    <option value="career">Career</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="blog-content" className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                <textarea
                  id="blog-content"
                  value={newBlog.content}
                  onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                  placeholder="Enter blog content"
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleAddBlog}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Save Blog
                </button>
                <button
                  onClick={() => setIsAddingBlog(false)}
                  className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
         {blogs.map((blog) => (
  <div key={blog._id} className="bg-gray-50 rounded-lg p-4">
    <h3 className="font-semibold">{blog.title}</h3>
    <p className="text-sm text-gray-600">
      {new Date(blog.created_at).toDateString()}
    </p>
  </div>
))}

        </div>
      </div>
    </div>
  );
}

// College Management Component
function CollegeManagement() {
  const [colleges, setColleges] = useState<any[]>([]);
  // const [colleges, setColleges] = useState<any[]>([
  //   {
  //     id: 1,
  //     name: "Harvard University",
  //     location: "USA",
  //     type: "Private",
  //     status: "Active",
  //     description: "Harvard University is a private Ivy League research university in Cambridge, Massachusetts, established in 1636.",
  //     established: "1636",
  //     students: "20,000+",
  //     website: "https://harvard.edu",
  //     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Harvard_shield_wreath.svg/1200px-Harvard_shield_wreath.svg.png",
  //     ranking: "#1",
  //     tuition: "$54,269",
  //     acceptanceRate: "4.6%"
  //   },
  //   {
  //     id: 2,
  //     name: "Oxford University",
  //     location: "UK",
  //     type: "Public",
  //     status: "Active",
  //     description: "The University of Oxford is a collegiate research university in Oxford, England, established in 1096.",
  //     established: "1096",
  //     students: "24,000+",
  //     website: "https://ox.ac.uk",
  //     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Oxford_University_Coat_of_Arms.svg/1200px-Oxford_University_Coat_of_Arms.svg.png",
  //     ranking: "#2",
  //     tuition: "£9,250",
  //     acceptanceRate: "17.5%"
  //   },
  //   {
  //     id: 3,
  //     name: "Stanford University",
  //     location: "USA",
  //     type: "Private",
  //     status: "Active",
  //     description: "Stanford University is a private research university in Stanford, California, established in 1885.",
  //     established: "1885",
  //     students: "17,000+",
  //     website: "https://stanford.edu",
  //     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Stanford_Cardinal_logo.svg/1200px-Stanford_Cardinal_logo.svg.png",
  //     ranking: "#3",
  //     tuition: "$56,169",
  //     acceptanceRate: "4.3%"
  //   },
  // ]);
  const [isAddingCollege, setIsAddingCollege] = useState(false);
  const [newCollege, setNewCollege] = useState({ name: "", location: "", type: "", description: "" });
  const [editingCollege, setEditingCollege] = useState<number | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editCollegeData, setEditCollegeData] = useState({ name: "", location: "", type: "", description: "" });
  const [viewingCollege, setViewingCollege] = useState<any | null>(null);
  const [isViewing, setIsViewing] = useState(false);
  

  useEffect(() => {
    // Fetch colleges from API or database
    const fetchColleges = async () => {
        const token = getToken();

  if (!token) {
    console.error("No auth token found");
    return;
  }
      try{

        const res = await fetch("/api/colleges");
        const data = await res.json();
        setColleges(data.colleges);
      }catch(error){
        console.error("Failed to fetch colleges", error);
      }

      // const res = await fetch("/api/colleges");
      // const data = await res.json();
      // setColleges(data.colleges);
    }
    // For now, using static data
    fetchColleges();
  } , []);
  const handleAddCollege = () => {
    if (newCollege.name && newCollege.location) {
      setColleges([...colleges, {
        id: colleges.length + 1,
        name: newCollege.name,
        location: newCollege.location,
        type: newCollege.type || "Private",
        status: "Active"
      }]);
      setNewCollege({ name: "", location: "", type: "", description: "" });
      setIsAddingCollege(false);
    }
  };

  const handleEditClick = (college: any) => {
    setEditCollegeData({
      name: college.name,
      location: college.location,
      type: college.type,
      description: college.description || ""
    });
    setEditingCollege(college.id);
    setIsEditing(true);
  };

  const handleUpdateCollege = () => {
    setColleges(colleges.map(college =>
      college.id === editingCollege
        ? { ...college, ...editCollegeData }
        : college
    ));
    setIsEditing(false);
    setEditingCollege(null);
    setEditCollegeData({ name: "", location: "", type: "", description: "" });
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingCollege(null);
    setEditCollegeData({ name: "", location: "", type: "", description: "" });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">College Management</h2>
            <p className="text-sm text-gray-600">Manage university and college information</p>
          </div>
          <button
            onClick={() => setIsAddingCollege(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add College
          </button>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {isAddingCollege && (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New College</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="college-name" className="block text-sm font-medium text-gray-700 mb-1">College Name</label>
                  <input
                    type="text"
                    id="college-name"
                    value={newCollege.name}
                    onChange={(e) => setNewCollege({ ...newCollege, name: e.target.value })}
                    placeholder="Enter college name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="college-location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    id="college-location"
                    value={newCollege.location}
                    onChange={(e) => setNewCollege({ ...newCollege, location: e.target.value })}
                    placeholder="City, Country"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="college-type" className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  id="college-type"
                  value={newCollege.type}
                  onChange={(e) => setNewCollege({ ...newCollege, type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select type</option>
                  <option value="Private">Private</option>
                  <option value="Public">Public</option>
                  <option value="Deemed">Deemed University</option>
                </select>
              </div>
              <div>
                <label htmlFor="college-description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  id="college-description"
                  value={newCollege.description}
                  onChange={(e) => setNewCollege({ ...newCollege, description: e.target.value })}
                  placeholder="Enter college description"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleAddCollege}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Save College
                </button>
                <button
                  onClick={() => setIsAddingCollege(false)}
                  className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {colleges.map((college) => (
            <div key={college.id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  {college.logo && (
                    <img
                      src={college.logo}
                      alt={college.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-900">{college.name}</h3>
                    <p className="text-sm text-gray-600">{college.location} • {college.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${college.status === 'Active'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                    }`}>
                    {college.status}
                  </span>
                  <Dialog open={isViewing && viewingCollege?.id === college.id} onOpenChange={(open) => !open && setIsViewing(false)}>
                    <DialogTrigger asChild>
                      <button
                        onClick={() => {
                          setViewingCollege(college);
                          setIsViewing(true);
                        }}
                        className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                        title="View College Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px]">
                      <DialogHeader>
                        <DialogTitle>College Details</DialogTitle>
                      </DialogHeader>
                      <div className="py-4">
                        {viewingCollege && (
                          <div className="space-y-6">
                            {/* College Header */}
                            <div className="flex items-center gap-4">
                              {viewingCollege.logo && (
                                <img
                                  src={viewingCollege.logo}
                                  alt={viewingCollege.name}
                                  className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                                />
                              )}
                              <div>
                                <h3 className="text-xl font-bold text-gray-900">{viewingCollege.name}</h3>
                                <p className="text-gray-600">{viewingCollege.location} • {viewingCollege.type}</p>
                              </div>
                            </div>

                            {/* College Stats Grid */}
                            <div className="grid grid-cols-2 gap-4">
                              {/* <div className="bg-blue-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Calendar className="w-4 h-4 text-blue-600" />
                                  <span className="text-sm font-medium text-blue-900">Established</span>
                                </div>
                                <p className="text-lg font-semibold text-blue-900">{viewingCollege.established}</p>
                              </div> */}

                              <div className="bg-green-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Users className="w-4 h-4 text-green-600" />
                                  <span className="text-sm font-medium text-green-900">Students</span>
                                </div>
                                <p className="text-lg font-semibold text-green-900">{viewingCollege.students}</p>
                              </div>

                              {/* <div className="bg-purple-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Award className="w-4 h-4 text-purple-600" />
                                  <span className="text-sm font-medium text-purple-900">Ranking</span>
                                </div>
                                <p className="text-lg font-semibold text-purple-900">{viewingCollege.ranking}</p>
                              </div> */}

                              <div className="bg-orange-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <TrendingUp className="w-4 h-4 text-orange-600" />
                                  <span className="text-sm font-medium text-orange-900">Acceptance Rate</span>
                                </div>
                                <p className="text-lg font-semibold text-orange-900">{viewingCollege.acceptanceRate}</p>
                              </div>
                            </div>

                            {/* Tuition and Website */}
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-gray-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <DollarSign className="w-4 h-4 text-gray-600" />
                                  <span className="text-sm font-medium text-gray-900">Tuition</span>
                                </div>
                                <p className="text-lg font-semibold text-gray-900">{viewingCollege.tuition}</p>
                              </div>

                              <div className="bg-gray-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Globe className="w-4 h-4 text-gray-600" />
                                  <span className="text-sm font-medium text-gray-900">Website</span>
                                </div>
                                <a
                                  href={viewingCollege.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:text-blue-800 underline"
                                >
                                  Visit Website
                                </a>
                              </div>
                            </div>

                            {/* Description */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <Info className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-medium text-gray-900">Description</span>
                              </div>
                              <p className="text-gray-700">{viewingCollege.description}</p>
                            </div>

                            {/* Status */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-900">Status:</span>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${viewingCollege.status === 'Active'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                                  }`}>
                                  {viewingCollege.status}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <DialogFooter>
                        <button
                          onClick={() => setIsViewing(false)}
                          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                        >
                          Close
                        </button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Dialog open={isEditing && editingCollege === college.id} onOpenChange={(open) => !open && handleCancelEdit()}>
                    <DialogTrigger asChild>
                      <button
                        onClick={() => handleEditClick(college)}
                        className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Edit College</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="edit-college-name" className="block text-sm font-medium text-gray-700 mb-1">College Name</label>
                            <input
                              type="text"
                              id="edit-college-name"
                              value={editCollegeData.name}
                              onChange={(e) => setEditCollegeData({ ...editCollegeData, name: e.target.value })}
                              placeholder="Enter college name"
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label htmlFor="edit-college-location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                            <input
                              type="text"
                              id="edit-college-location"
                              value={editCollegeData.location}
                              onChange={(e) => setEditCollegeData({ ...editCollegeData, location: e.target.value })}
                              placeholder="City, Country"
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="edit-college-type" className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                          <select
                            id="edit-college-type"
                            value={editCollegeData.type}
                            onChange={(e) => setEditCollegeData({ ...editCollegeData, type: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select type</option>
                            <option value="Private">Private</option>
                            <option value="Public">Public</option>
                            <option value="Deemed">Deemed University</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="edit-college-description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                          <textarea
                            id="edit-college-description"
                            value={editCollegeData.description}
                            onChange={(e) => setEditCollegeData({ ...editCollegeData, description: e.target.value })}
                            placeholder="Enter college description"
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <button
                          onClick={handleUpdateCollege}
                          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Save className="w-4 h-4" />
                          Update College
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <button className="p-2 text-gray-600 hover:text-red-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Exam Management Component
function ExamManagement() {
  const [exams, setExams] = useState<any[]>([]);
 
  const [isAddingExam, setIsAddingExam] = useState(false);
  const [newExam, setNewExam] = useState({ name: "", type: "", description: "" });
  const [editingExam, setEditingExam] = useState<number | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editExamData, setEditExamData] = useState({ name: "", type: "", description: "" });
  const [viewingExam, setViewingExam] = useState<any | null>(null);
  const [isViewing, setIsViewing] = useState(false);
  useEffect(() => {
    // Fetch exams from API or database
    const fetchExams = async () => {
        const token = getToken();
  if (!token) {
    console.error("No auth token found");
    return;
  }

      try{

        const res = await fetch("/api/exams");
        const data = await res.json();
        setExams(data.exams);
      }catch(error){
        console.error("Failed to fetch exams", error);
      }
    }
    // For now, using static data
    fetchExams();
  } , []);
  const handleAddExam = () => {
    if (newExam.name && newExam.type) {
      setExams([...exams, {
        id: exams.length + 1,
        name: newExam.name,
        type: newExam.type,
        status: "Active",
        description: newExam.description || "",
        duration: "",
        sections: "",
        scoreRange: "",
        fee: "",
        website: "",
        acceptedBy: ""
      }]);
      setNewExam({ name: "", type: "", description: "" });
      setIsAddingExam(false);
    }
  };

  const handleEditClick = (exam: any) => {
    setEditExamData({
      name: exam.name,
      type: exam.type,
      description: exam.description || ""
    });
    setEditingExam(exam.id);
    setIsEditing(true);
  };

  const handleUpdateExam = () => {
    setExams(exams.map(exam =>
      exam.id === editingExam
        ? { ...exam, ...editExamData }
        : exam
    ));
    setIsEditing(false);
    setEditingExam(null);
    setEditExamData({ name: "", type: "", description: "" });
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingExam(null);
    setEditExamData({ name: "", type: "", description: "" });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Exam Management</h2>
            <p className="text-sm text-gray-600">Manage exam information and details</p>
          </div>
          <button
            onClick={() => setIsAddingExam(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Exam
          </button>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {isAddingExam && (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Exam</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="exam-name" className="block text-sm font-medium text-gray-700 mb-1">Exam Name</label>
                  <input
                    type="text"
                    id="exam-name"
                    value={newExam.name}
                    onChange={(e) => setNewExam({ ...newExam, name: e.target.value })}
                    placeholder="Enter exam name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="exam-type" className="block text-sm font-medium text-gray-700 mb-1">Exam Type</label>
                  <select
                    id="exam-type"
                    value={newExam.type}
                    onChange={(e) => setNewExam({ ...newExam, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select type</option>
                    <option value="Standardized Test">Standardized Test</option>
                    <option value="Language Test">Language Test</option>
                    <option value="Graduate Test">Graduate Test</option>
                    <option value="Entrance Exam">Entrance Exam</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="exam-description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  id="exam-description"
                  value={newExam.description}
                  onChange={(e) => setNewExam({ ...newExam, description: e.target.value })}
                  placeholder="Enter exam description"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleAddExam}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Save Exam
                </button>
                <button
                  onClick={() => setIsAddingExam(false)}
                  className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {exams.map((exam) => (
            <div key={exam._id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900">{exam.name}</h3>
                  <p className="text-sm text-gray-600">{exam.type}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${exam.status === 'Active'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                    }`}>
                    {exam.status}
                  </span>
                  <Dialog open={isViewing && viewingExam?.id === exam.id} onOpenChange={(open) => !open && setIsViewing(false)}>
                    <DialogTrigger asChild>
                      <button
                        onClick={() => {
                          setViewingExam(exam);
                          setIsViewing(true);
                        }}
                        className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                        title="View Exam Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px]">
                      <DialogHeader>
                        <DialogTitle>Exam Details</DialogTitle>
                      </DialogHeader>
                      <div className="py-4">
                        {viewingExam && (
                          <div className="space-y-6">
                            {/* Exam Header */}
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                                <GraduationCap className="w-8 h-8 text-blue-600" />
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-gray-900">{viewingExam.name}</h3>
                                <p className="text-gray-600">{viewingExam.type}</p>
                              </div>
                            </div>

                            {/* Exam Stats Grid */}
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-blue-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Clock className="w-4 h-4 text-blue-600" />
                                  <span className="text-sm font-medium text-blue-900">Duration</span>
                                </div>
                                <p className="text-lg font-semibold text-blue-900">{viewingExam.duration}</p>
                              </div>

                              {/* <div className="bg-green-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Award className="w-4 h-4 text-green-600" />
                                  <span className="text-sm font-medium text-green-900">Score Range</span>
                                </div>
                                <p className="text-lg font-semibold text-green-900">{viewingExam.scoreRange}</p>
                              </div> */}

                              <div className="bg-purple-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <DollarSign className="w-4 h-4 text-purple-600" />
                                  <span className="text-sm font-medium text-purple-900">Exam Fee</span>
                                </div>
                                <p className="text-lg font-semibold text-purple-900">{viewingExam.fee}</p>
                              </div>

                              {/* <div className="bg-orange-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Globe className="w-4 h-4 text-orange-600" />
                                  <span className="text-sm font-medium text-orange-900">Website</span>
                                </div>
                                <a
                                  href={viewingExam.website}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:text-blue-800 underline"
                                >
                                  Visit Website
                                </a>
                              </div> */}
                            </div>

                            {/* Sections */}
                            {/* <div className="bg-gray-50 p-4 rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <BookOpen className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-medium text-gray-900">Sections</span>
                              </div>
                              <p className="text-gray-700">{viewingExam.sections}</p>
                            </div> */}

                            {/* Description */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <Info className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-medium text-gray-900">Description</span>
                              </div>
                              <p className="text-gray-700">{viewingExam.description}</p>
                            </div>

                            {/* Accepted By */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <Users className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-medium text-gray-900">Accepted By</span>
                              </div>
                              <p className="text-gray-700">{viewingExam.acceptedBy}</p>
                            </div>

                            {/* Status */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-900">Status:</span>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${viewingExam.status === 'Active'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                                  }`}>
                                  {viewingExam.status}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <DialogFooter>
                        <button
                          onClick={() => setIsViewing(false)}
                          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                        >
                          Close
                        </button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Dialog open={isEditing && editingExam === exam.id} onOpenChange={(open) => !open && handleCancelEdit()}>
                    <DialogTrigger asChild>
                      <button
                        onClick={() => handleEditClick(exam)}
                        className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Edit Exam</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="edit-exam-name" className="block text-sm font-medium text-gray-700 mb-1">Exam Name</label>
                            <input
                              type="text"
                              id="edit-exam-name"
                              value={editExamData.name}
                              onChange={(e) => setEditExamData({ ...editExamData, name: e.target.value })}
                              placeholder="Enter exam name"
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label htmlFor="edit-exam-type" className="block text-sm font-medium text-gray-700 mb-1">Exam Type</label>
                            <select
                              id="edit-exam-type"
                              value={editExamData.type}
                              onChange={(e) => setEditExamData({ ...editExamData, type: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="">Select type</option>
                              <option value="Standardized Test">Standardized Test</option>
                              <option value="Language Test">Language Test</option>
                              <option value="Graduate Test">Graduate Test</option>
                              <option value="Entrance Exam">Entrance Exam</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label htmlFor="edit-exam-description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                          <textarea
                            id="edit-exam-description"
                            value={editExamData.description}
                            onChange={(e) => setEditExamData({ ...editExamData, description: e.target.value })}
                            placeholder="Enter exam description"
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <button
                          onClick={handleUpdateExam}
                          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Save className="w-4 h-4" />
                          Update Exam
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <button className="p-2 text-gray-600 hover:text-red-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Country Management Component
function CountryManagement() {
  const [countries, setCountries] = useState<any[]>([]);
  
  const [isAddingCountry, setIsAddingCountry] = useState(false);
  const [newCountry, setNewCountry] = useState({ name: "", code: "", continent: "", description: "" });
  const [editingCountry, setEditingCountry] = useState<number | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editCountryData, setEditCountryData] = useState({ name: "", code: "", continent: "", description: "" });
  const [viewingCountry, setViewingCountry] = useState<any | null>(null);
  const [isViewing, setIsViewing] = useState(false);
  useEffect(() => {
    // Fetch countries from API or database
    const fetchCountries = async () => {
        const token = getToken();
  if (!token) {
    console.error("No auth token found");
    return;
  }
      try{

        const res = await fetch("/api/countries");
        const data = await res.json();
        setCountries(data.countries);
      }catch(error){
        console.error("Failed to fetch countries", error);
      }
    }
    // For now, using static data
    fetchCountries();
  } , []);
  const handleAddCountry = () => {
    if (newCountry.name && newCountry.code) {
      setCountries([...countries, {
        id: countries.length + 1,
        name: newCountry.name,
        code: newCountry.code,
        continent: newCountry.continent || "Asia",
        status: "Active"
      }]);
      setNewCountry({ name: "", code: "", continent: "", description: "" });
      setIsAddingCountry(false);
    }
  };

  const handleEditClick = (country: { id: number; name: string; code: string; continent: string; description?: string }) => {
    setEditCountryData({
      name: country.name,
      code: country.code,
      continent: country.continent,
      description: country.description || ""
    });
    setEditingCountry(country.id);
    setIsEditing(true);
  };

  const handleUpdateCountry = () => {
    setCountries(countries.map(country =>
      country.id === editingCountry
        ? { ...country, ...editCountryData }
        : country
    ));
    setIsEditing(false);
    setEditingCountry(null);
    setEditCountryData({ name: "", code: "", continent: "", description: "" });
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingCountry(null);
    setEditCountryData({ name: "", code: "", continent: "", description: "" });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Country Management</h2>
            <p className="text-sm text-gray-600">Manage country information and study destinations</p>
          </div>
          <button
            onClick={() => setIsAddingCountry(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Country

          </button>
        </div>
      </div>
      <div className="p-6 space-y-6">
        {isAddingCountry && (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Country</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="country-name" className="block text-sm font-medium text-gray-700 mb-1">Country Name</label>
                  <input
                    type="text"
                    id="country-name"
                    value={newCountry.name}
                    onChange={(e) => setNewCountry({ ...newCountry, name: e.target.value })}
                    placeholder="Enter country name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="country-code" className="block text-sm font-medium text-gray-700 mb-1">Country Code</label>
                  <input
                    type="text"
                    id="country-code"
                    value={newCountry.code}
                    onChange={(e) => setNewCountry({ ...newCountry, code: e.target.value })}
                    placeholder="e.g., US, UK, CA"
                    maxLength={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="country-continent" className="block text-sm font-medium text-gray-700 mb-1">Continent</label>
                <select
                  id="country-continent"
                  value={newCountry.continent}
                  onChange={(e) => setNewCountry({ ...newCountry, continent: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select continent</option>
                  <option value="North America">North America</option>
                  <option value="South America">South America</option>
                  <option value="Europe">Europe</option>
                  <option value="Asia">Asia</option>
                  <option value="Africa">Africa</option>
                  <option value="Oceania">Oceania</option>
                </select>
              </div>
              <div>
                <label htmlFor="country-description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  id="country-description"
                  value={newCountry.description}
                  onChange={(e) => setNewCountry({ ...newCountry, description: e.target.value })}
                  placeholder="Enter country description"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleAddCountry}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Save Country
                </button>
                <button
                  onClick={() => setIsAddingCountry(false)}
                  className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {countries.map((country) => (
            <div key={country._id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900">{country.name}</h3>
                  <p className="text-sm text-gray-600">Code: {country.code} • Continent: {country.continent}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${country.status === 'Active'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                    }`}>
                    {country.status}
                  </span>
                  <Dialog open={isViewing && viewingCountry?.id === country.id} onOpenChange={(open) => !open && setIsViewing(false)}>
                    <DialogTrigger asChild>
                      <button
                        onClick={() => {
                          setViewingCountry(country);
                          setIsViewing(true);
                        }}
                        className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                        title="View Country Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px]">
                      <DialogHeader>
                        <DialogTitle>Country Details</DialogTitle>
                      </DialogHeader>
                      <div className="py-4">
                        {viewingCountry && (
                          <div className="space-y-6">
                            {/* Country Header */}
                            <div className="flex items-center gap-4">
                              {viewingCountry.flag && (
                                <img
                                  src={viewingCountry.flag}
                                  alt={viewingCountry.name}
                                  className="w-16 h-12 object-cover border border-gray-200 rounded"
                                />
                              )}
                              <div>
                                <h3 className="text-xl font-bold text-gray-900">{viewingCountry.name}</h3>
                                <p className="text-gray-600">{viewingCountry.code} • {viewingCountry.continent}</p>
                              </div>
                            </div>

                            {/* Country Stats Grid */}
                            <div className="grid grid-cols-2 gap-4">

                              {/* <div className="bg-blue-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Globe className="w-4 h-4 text-blue-600" />
                                  <span className="text-sm font-medium text-blue-900">Capital</span>
                                </div>
                                <p className="text-lg font-semibold text-blue-900">{viewingCountry.capital}</p>
                              </div> */}

                              {/* <div className="bg-green-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Users className="w-4 h-4 text-green-600" />
                                  <span className="text-sm font-medium text-green-900">Population</span>
                                </div>
                                <p className="text-lg font-semibold text-green-900">{viewingCountry.population}</p>
                              </div> */}

                              <div className="bg-purple-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <DollarSign className="w-4 h-4 text-purple-600" />
                                  <span className="text-sm font-medium text-purple-900">Currency</span>
                                </div>
                                <p className="text-lg font-semibold text-purple-900">{viewingCountry.currency}</p>
                              </div>

                              <div className="bg-orange-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <BookOpen className="w-4 h-4 text-orange-600" />
                                  <span className="text-sm font-medium text-orange-900">Language</span>
                                </div>
                                <p className="text-lg font-semibold text-orange-900">{viewingCountry.language}</p>
                              </div>
                            </div>

                            {/* Education Stats */}
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-gray-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <GraduationCap className="w-4 h-4 text-gray-600" />
                                  <span className="text-sm font-medium text-gray-900">Universities</span>
                                </div>
                                <p className="text-lg font-semibold text-gray-900">{viewingCountry.universities}</p>
                              </div>

                              <div className="bg-indigo-50 p-4 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Globe className="w-4 h-4 text-indigo-600" />
                                  <span className="text-sm font-medium text-indigo-900">International Students</span>
                                </div>
                                <p className="text-lg font-semibold text-indigo-900">{viewingCountry.internationalStudents}</p>
                              </div>
                            </div>

                            {/* Description */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <Info className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-medium text-gray-900">Description</span>
                              </div>
                              <p className="text-gray-700">{viewingCountry.description}</p>
                            </div>

                            {/* Status */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-900">Status:</span>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${viewingCountry.status === 'Active'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                                  }`}>
                                  {viewingCountry.status}
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      <DialogFooter>
                        <button
                          onClick={() => setIsViewing(false)}
                          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                        >
                          Close
                        </button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Dialog open={isEditing && editingCountry === country.id} onOpenChange={(open) => !open && handleCancelEdit()}>
                    <DialogTrigger asChild>
                      <button
                        onClick={() => handleEditClick(country)}
                        className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Edit Country</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="edit-country-name" className="block text-sm font-medium text-gray-700 mb-1">Country Name</label>
                            <input
                              type="text"
                              id="edit-country-name"
                              value={editCountryData.name}
                              onChange={(e) => setEditCountryData({ ...editCountryData, name: e.target.value })}
                              placeholder="Enter country name"
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                          <div>
                            <label htmlFor="edit-country-code" className="block text-sm font-medium text-gray-700 mb-1">Country Code</label>
                            <input
                              type="text"
                              id="edit-country-code"
                              value={editCountryData.code}
                              onChange={(e) => setEditCountryData({ ...editCountryData, code: e.target.value })}
                              placeholder="e.g., US, UK, CA"
                              maxLength={3}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="edit-country-continent" className="block text-sm font-medium text-gray-700 mb-1">Continent</label>
                          <select
                            id="edit-country-continent"
                            value={editCountryData.continent}
                            onChange={(e) => setEditCountryData({ ...editCountryData, continent: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select continent</option>
                            <option value="North America">North America</option>
                            <option value="South America">South America</option>
                            <option value="Europe">Europe</option>
                            <option value="Asia">Asia</option>
                            <option value="Africa">Africa</option>
                            <option value="Oceania">Oceania</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="edit-country-description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                          <textarea
                            id="edit-country-description"
                            value={editCountryData.description}
                            onChange={(e) => setEditCountryData({ ...editCountryData, description: e.target.value })}
                            placeholder="Enter country description"
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <button
                          onClick={handleUpdateCountry}
                          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Save className="w-4 h-4" />
                          Update Country
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <button className="p-2 text-gray-600 hover:text-red-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}