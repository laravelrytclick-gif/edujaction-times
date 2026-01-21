import React from 'react';

// Define the structure for category data
interface Category {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const CATEGORIES: Category[] = [
  {
    title: 'Location',
    description: 'Find schools near you or across the country.',
    icon: (
      <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
      </svg>
    ),
  },
  {
    title: 'Tuition & Aid',
    description: 'Search by cost, scholarships, and financial aid.',
    icon: (
      <span className="text-2xl font-bold text-primary">$</span>
    ),
  },
  {
    title: 'Majors',
    description: 'Explore schools known for your field of study.',
    icon: (
      <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 11.55C9.64 9.35 6.48 8 3 8v11c3.48 0 6.64 1.35 9 3.55 2.36-2.2 5.52-3.55 9-3.55V8c-3.48 0-6.64 1.35-9 3.55zM12 8c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3z" />
      </svg>
    ),
  },
  {
    title: 'Campus Life',
    description: 'Athletics, greek life, and housing options.',
    icon: (
      <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
      </svg>
    ),
  },
];

const Category: React.FC = () => {
  return (
    <section className="bg-background py-4  px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-foreground mb-2">Browse by Category</h2>
          <p className="text-foreground text-lg">
            Narrow down your search based on what matters most to you.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="group p-8 bg-card rounded-2xl border border-card cursor-pointer hover:bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 bg-background rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:shadow-md transition-shadow">
                {category.icon}
              </div>

              {/* Text Content */}
              <h3 className="text-xl font-bold text-foreground mb-3">
                {category.title}
              </h3>
              <p className="text-foreground text-sm leading-relaxed">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;