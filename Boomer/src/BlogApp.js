import React, { useState, useEffect } from "react";
import BlogEditor from "./BlogEditor";
import BlogList from "./BlogList";
import BlogView from "./BlogView";
import "./BlogApp.css";

function BlogApp() {
  const [blogs, setBlogs] = useState([]);
  const [currentView, setCurrentView] = useState("list"); // 'list', 'create', 'view'
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [editingBlog, setEditingBlog] = useState(null);

  // Load blogs from localStorage on mount
  useEffect(() => {
    const savedBlogs = localStorage.getItem("homeZoneBlogs");
    if (savedBlogs) {
      setBlogs(JSON.parse(savedBlogs));
    }
  }, []);

  // Save blogs to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("homeZoneBlogs", JSON.stringify(blogs));
  }, [blogs]);

  const handleCreateBlog = (blog) => {
    const newBlog = {
      ...blog,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      views: 0,
    };
    setBlogs([newBlog, ...blogs]);
    setCurrentView("list");
  };

  const handleUpdateBlog = (updatedBlog) => {
    setBlogs(blogs.map((blog) =>
      blog.id === updatedBlog.id ? { ...updatedBlog, updatedAt: new Date().toISOString() } : blog
    ));
    setEditingBlog(null);
    setCurrentView("view");
    setSelectedBlog(updatedBlog);
  };

  const handleDeleteBlog = (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      setBlogs(blogs.filter((blog) => blog.id !== id));
      setCurrentView("list");
      setSelectedBlog(null);
    }
  };

  const handleViewBlog = (blog) => {
    const updatedBlog = { ...blog, views: (blog.views || 0) + 1 };
    setBlogs(blogs.map((b) => (b.id === blog.id ? updatedBlog : b)));
    setSelectedBlog(updatedBlog);
    setCurrentView("view");
  };

  const handleEditBlog = (blog) => {
    setEditingBlog(blog);
    setCurrentView("create");
  };

  const handleCancelEdit = () => {
    setEditingBlog(null);
    if (selectedBlog) {
      setCurrentView("view");
    } else {
      setCurrentView("list");
    }
  };

  return (
    <div className="blog-app">
      <header className="blog-header">
        <h1>Home-Zone Blog</h1>
        <nav className="blog-nav">
          <button
            className={currentView === "list" ? "active" : ""}
            onClick={() => {
              setCurrentView("list");
              setSelectedBlog(null);
              setEditingBlog(null);
            }}
          >
            All Blogs
          </button>
          <button
            className={currentView === "create" && !editingBlog ? "active" : ""}
            onClick={() => {
              setCurrentView("create");
              setEditingBlog(null);
            }}
          >
            Create New
          </button>
        </nav>
      </header>

      <main className="blog-main">
        {currentView === "list" && (
          <BlogList
            blogs={blogs}
            onViewBlog={handleViewBlog}
            onDeleteBlog={handleDeleteBlog}
            onEditBlog={handleEditBlog}
          />
        )}

        {currentView === "create" && (
          <BlogEditor
            onSave={editingBlog ? handleUpdateBlog : handleCreateBlog}
            onCancel={handleCancelEdit}
            editingBlog={editingBlog}
          />
        )}

        {currentView === "view" && selectedBlog && (
          <BlogView
            blog={selectedBlog}
            onBack={() => setCurrentView("list")}
            onEdit={() => handleEditBlog(selectedBlog)}
            onDelete={() => handleDeleteBlog(selectedBlog.id)}
          />
        )}
      </main>
    </div>
  );
}

export default BlogApp;
