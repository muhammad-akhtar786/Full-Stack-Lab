import { useState } from 'react';
import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import Button from './ui/Button';
import ErrorMessage from './ui/ErrorMessage';
import Spinner from './ui/Spinner';
import NewPostForm from './NewPostForm';
import PostItem from './PostItem';

const PAGE_SIZE = 3;

function UserPosts({ userId }) {
  // The URL contains userId: when userId changes, useFetch fetches again
  const { data: posts, loading, error, refetch } = useFetch(`${API_URL}/users/${userId}/posts`);
  const [newPosts, setNewPosts] = useState([]); // posts created in this session
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  if (loading) return <Spinner label="Loading posts..." />;
  if (error) return <ErrorMessage message={error} onRetry={refetch} />;

  const handleCreated = (createdPost) => {
    // The demo API returns the same id every time, so we give each new post its own id.
    const post = { ...createdPost, id: `new-${Date.now()}` };
    setNewPosts((current) => [post, ...current]); // new array: never push into state
  };

  const allPosts = [...newPosts, ...posts];
  const shownPosts = allPosts.slice(0, visibleCount);

  return (
    <div>
      <NewPostForm userId={userId} onCreated={handleCreated} />
      <p>{allPosts.length} posts</p>

      {shownPosts.map((post) => (
        <PostItem key={post.id} post={post} isNew={String(post.id).startsWith('new-')} />
      ))}

      {visibleCount < allPosts.length && (
        <Button variant="secondary" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
          Show more
        </Button>
      )}
    </div>
  );
}

export default UserPosts;
