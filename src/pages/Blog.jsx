import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiClock,
  FiSearch,
} from "react-icons/fi";

const articles = [
  {
    id: "future-of-digital-business",
    category: "Digital Strategy",
    title: "The Future of Digital Business: What Companies Need to Know",
    excerpt:
      "Technology is changing how businesses connect, compete and grow. Here are the shifts worth paying attention to.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=85&w=1400",
    date: "December 08, 2026",
    readTime: "6 min read",
    author: "IntroWorld Editorial",
    featured: true,
  },
  {
    id: "website-that-converts",
    category: "Web Development",
    title: "A Beautiful Website Is Not Enough. It Must Work.",
    excerpt:
      "Why great website design needs to go beyond appearance and create a meaningful user experience.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=85&w=1000",
    date: "December 02, 2026",
    readTime: "5 min read",
    author: "IntroWorld Editorial",
  },
  {
    id: "building-a-brand",
    category: "Branding",
    title: "Building a Brand People Remember",
    excerpt:
      "A strong brand is more than a logo. It is the feeling and experience people associate with your business.",
    image:
      "https://images.unsplash.com/photo-1634942536790-2533b5f6b6b2?q=85&w=1000",
    date: "November 25, 2026",
    readTime: "4 min read",
    author: "IntroWorld Editorial",
  },
  {
    id: "digital-marketing-growth",
    category: "Marketing",
    title: "Growing Your Business Through Smarter Digital Marketing",
    excerpt:
      "A practical look at how businesses can build visibility and meaningful relationships online.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=85&w=1000",
    date: "November 18, 2026",
    readTime: "7 min read",
    author: "IntroWorld Editorial",
  },
  {
    id: "technology-and-innovation",
    category: "Technology",
    title: "Technology Should Solve Problems, Not Create Them",
    excerpt:
      "Choosing the right digital tools starts with understanding the problem your business is trying to solve.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=85&w=1000",
    date: "November 10, 2026",
    readTime: "5 min read",
    author: "IntroWorld Editorial",
  },
  {
    id: "user-experience-matters",
    category: "Web Development",
    title: "Why User Experience Matters More Than Ever",
    excerpt:
      "The little details that make a digital product easier, clearer and more enjoyable to use.",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=85&w=1000",
    date: "November 03, 2026",
    readTime: "4 min read",
    author: "IntroWorld Editorial",
  },
];

const categories = [
  "All",
  "Digital Strategy",
  "Web Development",
  "Branding",
  "Marketing",
  "Technology",
];

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const featuredArticle = articles.find((article) => article.featured);

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "All" || article.category === activeCategory;

    const matchesSearch =
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(search.toLowerCase());

    return !article.featured && matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#F7F6F2] text-[#14243A] min-h-screen">
      {/* HERO */}
      <section className="px-6 md:px-12 lg:px-20 pt-36 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <span className="w-10 h-px bg-[#C5A46D]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#A88755]">
              The IntroWorld Journal
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-serif text-6xl md:text-8xl lg:text-[105px] leading-[0.95]">
                Ideas worth
                <br />
                <span className="italic text-[#B99A69]">exploring.</span>
              </h1>
            </div>

            <div className="lg:col-span-4 pb-3">
              <p className="text-gray-500 leading-relaxed max-w-sm">
                Perspectives on technology, creativity and business. Insights to
                help you think differently and move forward.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      {featuredArticle && (
        <section className="px-6 md:px-12 lg:px-20 pb-24">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center border-t border-[#14243A]/15 pt-5 mb-8">
              <span className="text-xs uppercase tracking-[0.2em] text-[#A88755]">
                Editor's Pick
              </span>
              <span className="text-xs text-gray-400">Featured Article</span>
            </div>

            <Link
              to={`/blog/${featuredArticle.id}`}
              className="group grid lg:grid-cols-12 bg-[#EAE8E1] overflow-hidden"
            >
              <div className="lg:col-span-7 overflow-hidden min-h-[300px] md:min-h-[500px]">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />
              </div>

              <div className="lg:col-span-5 p-8 md:p-12 lg:p-14 flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#A88755]">
                    {featuredArticle.category}
                  </span>

                  <h2 className="font-serif text-4xl md:text-5xl leading-tight mt-6 group-hover:text-[#A88755] transition">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-gray-500 leading-relaxed mt-6">
                    {featuredArticle.excerpt}
                  </p>
                </div>

                <div className="flex justify-between items-center mt-12 border-t border-[#14243A]/15 pt-6">
                  <div className="text-xs text-gray-500">
                    {featuredArticle.date}
                    <span className="mx-2">·</span>
                    {featuredArticle.readTime}
                  </div>

                  <span className="w-12 h-12 rounded-full bg-[#14243A] text-white flex items-center justify-center group-hover:bg-[#C5A46D] transition">
                    <FiArrowUpRight size={20} />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ARTICLES */}
      <section className="px-6 md:px-12 lg:px-20 pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-t border-[#14243A]/15 pt-8 mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#A88755]">
                Latest Thinking
              </span>
              <h2 className="font-serif text-4xl md:text-5xl mt-4">
                From the journal.
              </h2>
            </div>

            <div className="relative w-full lg:w-72">
              <FiSearch className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-full bg-transparent border-b border-[#14243A]/20 pl-8 pr-3 py-3 outline-none focus:border-[#C5A46D] text-sm"
              />
            </div>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="flex gap-3 overflow-x-auto pb-5 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 px-5 py-3 text-xs transition ${
                  activeCategory === category
                    ? "bg-[#14243A] text-white"
                    : "border border-[#14243A]/15 text-gray-500 hover:border-[#C5A46D] hover:text-[#14243A]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* ARTICLE GRID */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-14">
            {filteredArticles.map((article) => (
              <Link
                to={`/blog/${article.id}`}
                key={article.id}
                className="group"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EAE8E1]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                </div>

                <div className="pt-6">
                  <div className="flex justify-between items-center gap-3">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#A88755]">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-400">
                      {article.date}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl leading-tight mt-5 group-hover:text-[#A88755] transition">
                    {article.title}
                  </h3>

                  <p className="text-sm text-gray-500 leading-relaxed mt-4">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between border-t border-[#14243A]/15 mt-6 pt-5">
                    <span className="flex items-center gap-2 text-xs text-gray-500">
                      <FiClock />
                      {article.readTime}
                    </span>

                    <span className="flex items-center gap-2 text-xs uppercase tracking-wider group-hover:text-[#A88755] transition">
                      Read article <FiArrowUpRight />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-20">
              <h3 className="font-serif text-3xl">No articles found.</h3>
              <p className="text-gray-500 mt-3">
                Try another search or category.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-6 text-sm border-b border-[#C5A46D] pb-2"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* NEWSLETTER CTA */}
      <section className="bg-[#14243A] text-white px-6 md:px-12 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#C5A46D]">
              Stay Curious
            </span>

            <h2 className="font-serif text-4xl md:text-6xl mt-5 leading-tight">
              Good ideas deserve to be shared.
            </h2>
          </div>

          <div>
            <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
              Explore ideas and perspectives on the changing world of business,
              design and technology.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-4 border border-[#C5A46D] px-7 py-4 text-sm hover:bg-[#C5A46D] hover:text-[#14243A] transition"
            >
              Connect with us <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
