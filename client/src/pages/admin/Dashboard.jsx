import { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import BlogTableItem from "../../components/admin/BlogTableItem";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    blogs: 0,
    comments: 0,
    drafts: 0,
    recentBlogs: [],
  });

  const { axios } = useAppContext();

  const fetchDashboard = async () => {
    try {
      const { data } = await axios.get("/api/admin/dashboard");

      data.success
        ? setDashboardData(data.dashboardData)
        : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <main className="admin-page dashboard-page flex-1">
      <header className="dashboard-hero">
        <div className="dashboard-hero-copy">
          <p className="dashboard-eyebrow">QUICKAIBLOG / CREATOR STUDIO</p>
          <h1>Your ideas, in motion.</h1>
          <p>
            A clear view of your publishing rhythm. Create, manage, and keep the
            conversation going.
          </p>
        </div>
        <div className="dashboard-hero-art" aria-hidden="true">
          <div className="dashboard-hero-orb">Q</div>
          <span className="dashboard-hero-spark dashboard-hero-spark-one" />
          <span className="dashboard-hero-spark dashboard-hero-spark-two" />
        </div>
      </header>

      <section className="dashboard-stats admin-stats">
        <article className="dashboard-stat-card dashboard-stat-blogs admin-stat-card">
          <div className="dashboard-stat-icon">
            <img src={assets.dashboard_icon_1} alt="" />
          </div>
          <div className="dashboard-stat-copy">
            <p className="dashboard-stat-label">Blogs</p>
            <p className="dashboard-stat-value">{dashboardData.blogs}</p>
            <p className="dashboard-stat-note">Across your library</p>
          </div>
          <span className="dashboard-stat-accent" aria-hidden="true" />
        </article>

        <article className="dashboard-stat-card dashboard-stat-comments admin-stat-card">
          <div className="dashboard-stat-icon">
            <img src={assets.dashboard_icon_2} alt="" />
          </div>
          <div className="dashboard-stat-copy">
            <p className="dashboard-stat-label">Comments</p>
            <p className="dashboard-stat-value">{dashboardData.comments}</p>
            <p className="dashboard-stat-note">From your readers</p>
          </div>
          <span className="dashboard-stat-accent" aria-hidden="true" />
        </article>

        <article className="dashboard-stat-card dashboard-stat-drafts admin-stat-card">
          <div className="dashboard-stat-icon">
            <img src={assets.dashboard_icon_3} alt="" />
          </div>
          <div className="dashboard-stat-copy">
            <p className="dashboard-stat-label">Drafts</p>
            <p className="dashboard-stat-value">{dashboardData.drafts}</p>
            <p className="dashboard-stat-note">Ready when you are</p>
          </div>
          <span className="dashboard-stat-accent" aria-hidden="true" />
        </article>
      </section>

      <section className="dashboard-recent">
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-eyebrow">YOUR CONTENT</p>
            <h2>Latest blogs</h2>
          </div>
          <div className="dashboard-recent-badge">
            <span />
            Recent updates
          </div>
        </div>

        <div className="admin-table-wrap dashboard-table-wrap relative max-w-4xl overflow-x-auto bg-white">
          <table className="admin-table w-full text-sm text-gray-500">
            <thead className="text-xs text-gray-600 text-left uppercase">
              <tr>
                <th scope="col" className="px-2 py-4 xl:px-6">
                  #
                </th>
                <th scope="col" className="px-2 py-4">
                  Blog Title
                </th>
                <th scope="col" className="px-2 py-4 max-sm:hidden">
                  Date
                </th>
                <th scope="col" className="px-2 py-4 max-sm:hidden">
                  Status
                </th>
                <th scope="col" className="px-2 py-4">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.recentBlogs.map((blog, index) => (
                <BlogTableItem
                  key={blog._id}
                  blog={blog}
                  fetchBlogs={fetchDashboard}
                  index={index + 1}
                />
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
