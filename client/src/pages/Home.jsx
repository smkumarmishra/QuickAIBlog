import Footer from "../components/Footer";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import BlogList from "./BlogList";

const Home = () => {
  return (
    <div className="home-page">
      <Navbar />
      <Header />
      <BlogList />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Home;
