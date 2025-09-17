const BlogList = ({ posts }) => {
  return (
    <div className="space-y-4 mt-6">
      {posts.length === 0 ? (
        <p className="text-gray-500 text-center">No posts yet. Add one!</p>
      ) : (
        posts.map((post, index) => (
          <div key={index} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-2">{post.title}</h2>
            <p>{post.content}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default BlogList;
