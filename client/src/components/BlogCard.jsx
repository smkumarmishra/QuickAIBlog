import { useNavigate } from "react-router-dom";

const BlogCard = ({ blog }) => {
  const { title, description, category, image, _id } = blog;
  const navigate = useNavigate();

  return (
    <article
      onClick={() => navigate(`/blog/${_id}`)}
      className="blog-card w-full overflow-hidden duration-300 cursor-pointer"
    >
      <img src={image} alt={title} className="blog-card-image" />
      <span className="blog-card-category px-3 py-1 inline-block rounded-full text-xs">
        {category}
      </span>
      <div className="blog-card-copy">
        <h2 className="mb-2">{title}</h2>
        <p
          className="mb-3 text-xs text-gray-600"
          dangerouslySetInnerHTML={{ __html: description.slice(0, 80) }}
        ></p>
      </div>
    </article>
  );
};

export default BlogCard;
