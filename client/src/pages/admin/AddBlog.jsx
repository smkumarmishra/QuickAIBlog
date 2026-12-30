import { useEffect, useRef, useState } from "react";
import { assets, blogCategories } from "../../assets/assets";
import Quill from "quill";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { parse } from "marked";

const AddBlog = () => {
  const { axios, fetchBlogs } = useAppContext();
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  const editorRef = useRef(null);
  const quillRef = useRef(null);
  const imageInputRef = useRef(null);

  const [image, setImage] = useState(false);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [category, setCategory] = useState("Startup");
  const [isPublished, setIsPublished] = useState(true);

  const generateContent = async () => {
    if (!title) return toast.error("Please enter a title");

    try {
      setLoading(true);

      const { data } = await axios.post("/api/blog/generate", {
        prompt: title,
      });

      if (data.success) {
        quillRef.current.root.innerHTML = parse(data.content);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      setIsAdding(true);

      const blog = {
        title,
        subTitle,
        description: quillRef.current.root.innerHTML,
        category,
        isPublished,
      };

      const formData = new FormData();
      formData.append("blog", JSON.stringify(blog));
      formData.append("image", image);

      const { data } = await axios.post("/api/blog/add", formData);

      if (data.success) {
        await fetchBlogs();
        toast.success(
          isPublished
            ? data.message
            : "Blog saved as a draft. Publish it from All blogs to show it on the homepage."
        );
        setImage(false);
        imageInputRef.current.value = "";
        setTitle("");
        setSubTitle("");
        quillRef.current.root.innerHTML = "";
        setCategory("Startup");
        setIsPublished(true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setIsAdding(false);
    }
  };

  useEffect(() => {
    // Initiate Quill only once
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, { theme: "snow" });
    }
  }, []);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="admin-page admin-form-page add-blog-page flex-1 text-gray-600"
    >
      <header className="content-page-heading add-blog-page-heading">
        <div>
          <p className="content-page-kicker">NEW STORY / EDITOR</p>
          <h1>Create something worth reading.</h1>
          <p className="content-page-description">
            Shape your idea, add the details, and share it with your readers.
          </p>
        </div>
        <span className="add-blog-heading-mark">YOUR NEXT BIG IDEA STARTS HERE</span>
      </header>

      <div className="add-blog-grid">
        <div className="admin-form-card add-blog-main w-full p-4 md:p-10">
          <div className="add-blog-field add-blog-upload-field">
            <p>Cover image</p>
            <label htmlFor="image" className="thumbnail-upload">
              <img
                src={!image ? assets.upload_area : URL.createObjectURL(image)}
                alt="upload"
                className="thumbnail-preview"
              />
              <span className="thumbnail-upload-caption">
                Click to choose a cover image
              </span>
              <input
                ref={imageInputRef}
                onChange={(e) => setImage(e.target.files[0])}
                type="file"
                id="image"
                hidden
                required
              />
            </label>
          </div>

          <div className="add-blog-field">
            <p>Story title</p>
            <input
              type="text"
              placeholder="Give your story a clear, memorable title"
              required
              className="w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded"
              onChange={(e) => setTitle(e.target.value)}
              value={title}
            />
          </div>

          <div className="add-blog-field">
            <p>Subtitle</p>
            <input
              type="text"
              placeholder="Add a little more context"
              required
              className="w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded"
              onChange={(e) => setSubTitle(e.target.value)}
              value={subTitle}
            />
          </div>

          <div className="add-blog-field add-blog-description-field">
            <p>Story content</p>
            <div className="add-blog-editor max-w-lg h-74 pb-16 sm:pb-10 pt-2 relative">
              <div ref={editorRef}></div>
              {loading && (
                <div className="absolute right-0 top-0 bottom-0 left-0 flex items-center justify-center bg-black/10 mt-2">
                  <div className="w-8 h-8 rounded-full border-2 border-t-white animate-spin"></div>
                </div>
              )}
              <button
                disabled={loading}
                type="button"
                onClick={generateContent}
                className="ai-generate-button absolute bottom-1 right-2 ml-2 text-xs px-4 py-1.5 rounded cursor-pointer"
              >
                Generate with AI
              </button>
            </div>
          </div>
        </div>

        <aside className="add-blog-settings">
          <div className="add-blog-settings-heading">
            <p className="add-blog-settings-kicker">PUBLISH SETTINGS</p>
            <h2>Make it yours.</h2>
            <p>Choose where it belongs and when it goes live.</p>
          </div>

          <div className="add-blog-field">
            <p>Category</p>
            <select
              onChange={(e) => setCategory(e.target.value)}
              name="category"
              className="mt-2 px-3 py-2 border text-gray-500 border-gray-300 outline-none rounded"
            >
              <option value="">Select category</option>
              {blogCategories.map((item, index) => {
                return (
                  <option key={index} value={item}>
                    {item}
                  </option>
                );
              })}
            </select>
          </div>

          <label className="publish-toggle">
            <span className="publish-toggle-copy">
              <strong>Publish now</strong>
              <small>Turn off to save this story as a draft.</small>
            </span>
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
          </label>

          <div className="add-blog-ai-note">
            <span>AI WRITING ASSIST</span>
            <p>Start with a title. Use AI to help bring your first draft to life.</p>
          </div>

          <button
            disabled={isAdding}
            type="submit"
            className="add-blog-submit-button cursor-pointer text-sm"
          >
            {isAdding ? "Adding..." : "Add Blog"}
          </button>
        </aside>
      </div>
    </form>
  );
};

export default AddBlog;
