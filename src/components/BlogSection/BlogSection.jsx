import "./BlogSection.css";
import BlogCard from "./BlogCard";

import blogImg from "../../assets/swiperImage1.png"; // you can change to detox image if you add
import authorImg from "../../assets/doc1.png"; // small face image

const BlogSection = () => {
  const blogs = [
    {
      image: blogImg,
      category: "Medical",
      date: "March 31, 2022",
      title: "6 Tips To Protect Your Mental Health When You’re Sick",
      author: "Rebecca Lee",
      authorImg: authorImg,
    },
    {
      image: blogImg,
      category: "Medical",
      date: "March 31, 2022",
      title: "6 Tips To Protect Your Mental Health When You’re Sick",
      author: "Rebecca Lee",
      authorImg: authorImg,
    },
    {
      image: blogImg,
      category: "Medical",
      date: "March 31, 2022",
      title: "6 Tips To Protect Your Mental Health When You’re Sick",
      author: "Rebecca Lee",
      authorImg: authorImg,
    },
  ];

  return (
    <section className="section blog-section">
      <div className="container">
        <p className="blog-subtitle">Blog & News</p>
        <h2 className="blog-heading">Read Our Latest News</h2>

        <div className="blog-grid">
          {blogs.map((blog, index) => (
            <BlogCard key={index} {...blog} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
