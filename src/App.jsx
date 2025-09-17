import { useEffect } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useTheme } from "./context/ThemeContext";
import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";

function App() {
  const [posts, setPosts] = useLocalStorage("blogPosts", []);
  const { toggleTheme } = useTheme();

  const addPost = (post) => {
    setPosts([...posts, post]);
  };

  useEffect(() => {
    if (posts.length > 0) {
      document.title = posts[posts.length - 1].title;
    } else {
      document.title = "My Blog";
    }
  }, [posts]);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Blog</h1>
        <button
          onClick={toggleTheme}
          className="px-3 py-1 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
        >
          Toggle Theme
        </button>
      </div>
      <BlogForm addPost={addPost} />
      <BlogList posts={posts} />
    </div>
  );
}

export default App;
