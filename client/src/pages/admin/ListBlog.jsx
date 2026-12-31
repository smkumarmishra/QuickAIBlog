import { useEffect, useState } from "react";
import BlogTableItem from "../../components/admin/BlogTableItem";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ListBlog = () => {
  const [blogs, setBlogs] = useState([]);

  const { axios } = useAppContext();

  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get("/api/admin/blogs");

      if (data.success) { 
        
        setBlogs(data.blogs);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <main className="admin-page admin-content-page blog-list-page flex-1">
      <header className="content-page-heading">
        <div>
          <p className="content-page-kicker">STORY ARCHIVE</p>
          <h1>Blog library</h1>
          <p className="content-page-description">
            Every story, all in one place. Keep your collection fresh.
          </p>
        </div>
        <div className="content-page-count">
          <span />
          {blogs.length} {blogs.length === 1 ? "story" : "stories"}
        </div>
      </header>

      <div className="admin-table-wrap content-table-wrap relative mt-5 max-w-4xl overflow-x-auto bg-white">
        <table className="admin-table w-full text-sm text-gray-500">
          <thead className="text-xs text-gray-600 text-left uppercase">
            <tr>
              <th scope="col" className="px-2 py-4 xl:px-6">
                {" "}
                #{" "}
              </th>
              <th scope="col" className="px-2 py-4">
                {" "}
                Blog Title{" "}
              </th>
              <th scope="col" className="px-2 py-4 max-sm:hidden">
                {" "}
                Date{" "}
              </th>
              <th scope="col" className="px-2 py-4 max-sm:hidden">
                {" "}
                Status{" "}
              </th>
              <th scope="col" className="px-2 py-4">
                {" "}
                Actions{" "}
              </th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog, index) => {
              return (
                <BlogTableItem
                  key={blog._id}
                  blog={blog}
                  fetchBlogs={fetchBlogs}
                  index={index + 1}
                />
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default ListBlog;
