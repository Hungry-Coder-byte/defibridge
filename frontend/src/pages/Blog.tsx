// frontend/src/pages/Blog.tsx
import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { BlogPosts } from '../components/BlogPosts';
import { BlogPostForm } from '../components/BlogPostForm';
import { BlogPostError } from '../components/BlogPostError';
import { useAuthStore } from '../store/authStore';
import { useApiClient } from '../api/client';
import { BlogPost } from '../models/BlogPost';

interface BlogProps {}

export const Blog: React.FC<BlogProps> = () => {
  const history = useHistory();
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuthStore();
  const apiClient = useApiClient();

  useEffect(() => {
    if (!isAuthenticated) {
      history.push('/login');
    } else {
      setIsLoading(true);
      apiClient.getBlogPosts()
        .then((response) => {
          setBlogPosts(response.data);
          setIsLoading(false);
        })
        .catch((error) => {
          setError(error.message);
          setIsLoading(false);
        });
    }
  }, [isAuthenticated]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Blog</h1>
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {blogPosts.length > 0 && (
        <div className="flex flex-col gap-2 mb-4">
          {blogPosts.map((post) => (
            <BlogPost key={post._id} post={post} />
          ))}
        </div>
      )}
      {isAuthenticated && (
        <div className="flex flex-col gap-2 mb-4">
          <BlogPostForm onSubmit={(post) => setBlogPosts([...blogPosts, post])} />
        </div>
      )}
    </div>
  );
};