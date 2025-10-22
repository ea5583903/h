import React, { useState } from "react";
import "./BlogApp.css";

function BlogView({ blog, onBack, onEdit, onDelete }) {
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleCopyLink = () => {
    const blogUrl = `${window.location.origin}/blog/${blog.id}`;
    navigator.clipboard.writeText(blogUrl).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  const handleShare = (platform) => {
    const blogUrl = `${window.location.origin}/blog/${blog.id}`;
    const text = `Check out this blog: ${blog.title}`;

    let shareUrl;
    switch (platform) {
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          text
        )}&url=${encodeURIComponent(blogUrl)}`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          blogUrl
        )}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          blogUrl
        )}`;
        break;
      case "reddit":
        shareUrl = `https://reddit.com/submit?url=${encodeURIComponent(
          blogUrl
        )}&title=${encodeURIComponent(blog.title)}`;
        break;
      case "email":
        shareUrl = `mailto:?subject=${encodeURIComponent(
          blog.title
        )}&body=${encodeURIComponent(text + " " + blogUrl)}`;
        break;
      default:
        return;
    }

    window.open(shareUrl, "_blank", "width=600,height=400");
    setShowShareMenu(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    const blogContent = `
${blog.title}
By ${blog.author}
${formatDate(blog.createdAt)}

${blog.content}

Tags: ${blog.tags ? blog.tags.join(", ") : "None"}
Category: ${blog.category || "General"}
    `.trim();

    const blob = new Blob([blogContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${blog.title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="blog-view">
      <div className="blog-view-header">
        <button className="btn btn-back" onClick={onBack}>
          ← Back to All Blogs
        </button>
        <div className="blog-view-actions">
          <button className="btn btn-secondary" onClick={onEdit}>
            Edit
          </button>
          <button className="btn btn-danger" onClick={onDelete}>
            Delete
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setShowShareMenu(!showShareMenu)}
          >
            Share
          </button>
        </div>
      </div>

      {showShareMenu && (
        <div className="share-menu">
          <h4>Share this blog</h4>
          <div className="share-buttons">
            <button className="share-btn" onClick={handleCopyLink}>
              {copySuccess ? "Copied!" : "Copy Link"}
            </button>
            <button
              className="share-btn share-twitter"
              onClick={() => handleShare("twitter")}
            >
              Twitter
            </button>
            <button
              className="share-btn share-facebook"
              onClick={() => handleShare("facebook")}
            >
              Facebook
            </button>
            <button
              className="share-btn share-linkedin"
              onClick={() => handleShare("linkedin")}
            >
              LinkedIn
            </button>
            <button
              className="share-btn share-reddit"
              onClick={() => handleShare("reddit")}
            >
              Reddit
            </button>
            <button
              className="share-btn share-email"
              onClick={() => handleShare("email")}
            >
              Email
            </button>
            <button className="share-btn" onClick={handlePrint}>
              Print
            </button>
            <button className="share-btn" onClick={handleExport}>
              Export
            </button>
          </div>
        </div>
      )}

      <article className="blog-article">
        <div className="blog-article-meta">
          <span className="blog-category-badge">{blog.category || "General"}</span>
          <span className="blog-views-badge">{blog.views || 0} views</span>
        </div>

        <h1 className="blog-title">{blog.title}</h1>

        <div className="blog-info">
          <span className="blog-author-info">By {blog.author}</span>
          <span className="blog-date-info">{formatDate(blog.createdAt)}</span>
          {blog.updatedAt && (
            <span className="blog-updated-info">
              Updated: {formatDate(blog.updatedAt)}
            </span>
          )}
        </div>

        {blog.tags && blog.tags.length > 0 && (
          <div className="blog-tags-list">
            {blog.tags.map((tag, index) => (
              <span key={index} className="blog-tag-large">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="blog-content">
          {blog.content.split("\n").map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
}

export default BlogView;
