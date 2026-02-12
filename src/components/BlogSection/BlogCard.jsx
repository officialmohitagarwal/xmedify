const BlogCard = ({
  image,
  category,
  date,
  title,
  author,
  authorImg,
}) => {
  return (
    <div className="blog-card">
      <img src={image} alt={title} className="blog-image" />

      <div className="blog-content">
        <p className="blog-meta">
          {category} <span>|</span> {date}
        </p>

        <h3 className="blog-title">{title}</h3>

        <div className="blog-author">
          <img src={authorImg} alt={author} />
          <span>{author}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
