import React, { useState, useEffect } from "react";
import "./BlogApp.css";

function BlogEditor({ onSave, onCancel, editingBlog }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("General");

  useEffect(() => {
    if (editingBlog) {
      setTitle(editingBlog.title);
      setAuthor(editingBlog.author);
      setContent(editingBlog.content);
      setTags(editingBlog.tags ? editingBlog.tags.join(", ") : "");
      setCategory(editingBlog.category || "General");
    }
  }, [editingBlog]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !author.trim() || !content.trim()) {
      alert("Please fill in all required fields!");
      return;
    }

    const blog = {
      title: title.trim(),
      author: author.trim(),
      content: content.trim(),
      tags: tags.split(",").map(tag => tag.trim()).filter(tag => tag),
      category: category,
    };

    if (editingBlog) {
      blog.id = editingBlog.id;
      blog.createdAt = editingBlog.createdAt;
      blog.views = editingBlog.views;
    }

    onSave(blog);

    // Reset form
    setTitle("");
    setAuthor("");
    setContent("");
    setTags("");
    setCategory("General");
  };

  return (
    <div className="blog-editor">
      <h2>{editingBlog ? "Edit Blog Post" : "Create New Blog Post"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter blog title..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Author *</label>
          <input
            type="text"
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your name..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="General">General</option>
            <option value="Technology">Technology</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Travel">Travel</option>
            <option value="Food">Food</option>
            <option value="Education">Education</option>
            <option value="Business">Business</option>
            <option value="Health">Health</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="tags">Tags (comma separated)</label>
          <input
            type="text"
            id="tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="react, javascript, tutorial"
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content *</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your blog content here..."
            rows="15"
            required
          />
          <div className="char-count">{content.length} characters</div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingBlog ? "Update Blog" : "Publish Blog"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default BlogEditor;
