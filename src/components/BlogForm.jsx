import { useState } from "react";

const BlogForm = ({ addPost }) => {
  const [form, setForm] = useState({ title: "", content: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return;
    addPost(form);
    setForm({ title: "", content: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-4 bg-green-200 rounded-xl shadow-md">
      <input
        type="text"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Post Title"
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:border-pink-400 focus:ring-pink-400"
      />
      <textarea
        name="content"
        value={form.content}
        onChange={handleChange}
        placeholder="Post Content"
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:border-pink-400 focus:ring-pink-400"
      />
      <button type="submit" className="bg-pink-500 w-50 mx-auto block text-white px-4 py-2 rounded-lg hover:bg-pink-600">
        Add Post
      </button>
    </form>
  );
};

export default BlogForm;
