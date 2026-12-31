import { useEffect, useState } from "react";
import CommentsTableItem from "../../components/admin/CommentsTableItem";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Comments = () => {
  const [comments, setComments] = useState([]);
  const [filter, setFilter] = useState("Not Approved");

  const { axios } = useAppContext();

  const fetchComments = async () => {
    try {
      const { data } = await axios.get("/api/admin/comments");

      data.success ? setComments(data.comments) : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  // using fetch comments to get the comments from the backend when the component mounts...
  useEffect(() => {
    fetchComments();
  }, []);

  return (
    <main className="admin-page admin-content-page comments-page flex-1">
      <header className="content-page-heading comments-page-heading">
        <div>
          <p className="content-page-kicker">COMMUNITY / MODERATION</p>
          <h1>Comments</h1>
          <p className="content-page-description">
            Review the conversation and keep your community welcoming.
          </p>
        </div>
        <div className="admin-table-filter comment-filters">
          <button
            onClick={() => setFilter("Approved")}
            aria-pressed={filter === "Approved"}
            className={`comment-filter ${
              filter === "Approved" ? "comment-filter-active" : ""
            }`}
          >
            Approved
          </button>

          <button
            onClick={() => setFilter("Not Approved")}
            aria-pressed={filter === "Not Approved"}
            className={`comment-filter ${
              filter === "Not Approved" ? "comment-filter-active" : ""
            }`}
          >
            Not Approved
          </button>
        </div>
      </header>

      <div className="admin-table-wrap content-table-wrap comments-table-wrap relative max-w-3xl overflow-x-auto mt-5 bg-white">
        <table className="admin-table w-full text-sm text-gray-500">
          <thead className="text-xs text-gray-700 text-left uppercase">
            <tr>
              <th scope="col" className="px-6 py-3">
                {" "}
                Blog Title & Comment{" "}
              </th>
              <th scope="col" className="px-6 py-3 max-sm:hidden">
                {" "}
                Date{" "}
              </th>
              <th scope="col" className="px-6 py-3">
                {" "}
                Action{" "}
              </th>
            </tr>
          </thead>
          <tbody>
            {comments
              .filter((comment) => {
                if (filter === "Approved") return comment.isApproved === true;
                return comment.isApproved === false;
              })
              .map((comment, index) => (
                <CommentsTableItem
                  key={comment._id}
                  comment={comment}
                  index={index + 1}
                  fetchComments={fetchComments}
                />
              ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default Comments;
