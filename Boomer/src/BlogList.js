import React, { useState } from "react";
import "./BlogApp.css";

function BlogList({ blogs, onViewBlog, onDeleteBlog, onEditBlog }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      filterCategory === "All" || blog.category === filterCategory;

    return matchesSearch && matchesCategory;
  });

  const categories = ["All", ...new Set(blogs.map((blog) => blog.category || "General"))];

  return (
    <div className="blog-list">
      <div className="blog-filters">
        <input
          type="text"
          className="search-input"
          placeholder="Search blogs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="category-filter"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filteredBlogs.length === 0 ? (
        <div className="no-blogs">
          <h3>No blogs found</h3>
          <p>
            {blogs.length === 0
              ? "Create your first blog post to get started!"
              : "Try adjusting your search or filters."}
          </p>
        </div>
      ) : (
        <div className="blogs-grid">
          {filteredBlogs.map((blog) => (
            <div key={blog.id} className="blog-card">
              <div className="blog-card-header">
                <span className="blog-category">{blog.category || "General"}</span>
                <span className="blog-views">{blog.views || 0} views</span>
              </div>
              <h3 onClick={() => onViewBlog(blog)}>{blog.title}</h3>
              <p className="blog-excerpt">
                {blog.content.substring(0, 150)}
                {blog.content.length > 150 ? "..." : ""}
              </p>
              <div className="blog-meta">
                <span className="blog-author">By {blog.author}</span>
                <span className="blog-date">{formatDate(blog.createdAt)}</span>
              </div>
              {blog.tags && blog.tags.length > 0 && (
                <div className="blog-tags">
                  {blog.tags.map((tag, index) => (
                    <span key={index} className="blog-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <div className="blog-actions">
                <button
                  className="btn btn-small btn-primary"
                  onClick={() => onViewBlog(blog)}
                >
                  Read More
                </button>
                <button
                  className="btn btn-small btn-secondary"
                  onClick={() => onEditBlog(blog)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-small btn-danger"
                  onClick={() => onDeleteBlog(blog.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BlogList;
