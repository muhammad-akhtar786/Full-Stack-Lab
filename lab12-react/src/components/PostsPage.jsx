import { useState } from 'react';
import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import PostComments from './PostComments';
import { Accordion, AccordionItem } from './ui/Accordion';
import Button from './ui/Button';
import ButtonGroup from './ui/ButtonGroup';
import Card from './ui/Card';
import ErrorMessage from './ui/ErrorMessage';
import SearchInput from './ui/SearchInput';
import Spinner from './ui/Spinner';
import styles from './PostsPage.module.css';

const PAGE_SIZE = 5;

export default function PostsPage() {
  const { data: posts, loading, error, refetch } = useFetch(
    `${API_URL}/posts?_limit=20`
  );
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  // Task 5: local state for added and deleted posts
  const [addedPosts, setAddedPosts] = useState([]);
  const [deletedIds, setDeletedIds] = useState([]);

  // Add post form state
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // Per-post delete state
  const [deletingIds, setDeletingIds] = useState([]);
  const [deleteErrors, setDeleteErrors] = useState({});

  function handleSearchChange(newText) {
    setSearch(newText);
    setPage(1);
  }

  async function handleAddPost(event) {
    event.preventDefault();
    const title = newTitle.trim();
    const body = newBody.trim();
    if (!title || !body || submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, body, userId: 1 }),
      });

      if (!response.ok) {
        throw new Error(`Failed to add post (${response.status})`);
      }

      const created = await response.json();
      const localPost = {
        ...created,
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        isNew: true,
      };

      setAddedPosts((current) => [localPost, ...current]);
      setNewTitle('');
      setNewBody('');
      setPage(1);
    } catch (err) {
      setSubmitError(err.message || 'Failed to add post');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeletePost(id) {
    if (deletingIds.includes(id)) return;

    setDeletingIds((current) => [...current, id]);
    setDeleteErrors((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });

    try {
      const response = await fetch(`${API_URL}/posts/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Failed to delete post (${response.status})`);
      }

      setDeletedIds((current) => [...current, id]);
      setAddedPosts((current) => current.filter((p) => p.id !== id));
    } catch (err) {
      setDeleteErrors((current) => ({
        ...current,
        [id]: err.message || 'Failed to delete post',
      }));
    } finally {
      setDeletingIds((current) => current.filter((item) => item !== id));
    }
  }

  // Derive visible list from fetched posts, addedPosts, and deletedIds
  const combinedPosts = [...addedPosts, ...(posts ?? [])].filter(
    (post) => !deletedIds.includes(post.id)
  );

  const query = search.trim().toLowerCase();
  const filteredPosts = combinedPosts.filter((post) =>
    post.title.toLowerCase().includes(query)
  );

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visiblePosts = filteredPosts.slice(startIndex, startIndex + PAGE_SIZE);

  const isAddDisabled = !newTitle.trim() || !newBody.trim() || submitting;

  return (
    <Card title="Posts Explorer">
      <form className={styles.addForm} onSubmit={handleAddPost}>
        <h4 className={styles.formHeading}>Add New Post</h4>
        <SearchInput
          label="Title"
          value={newTitle}
          onChange={setNewTitle}
          placeholder="Enter post title..."
        />
        <label className={styles.textareaField}>
          <span className={styles.textareaLabel}>Text</span>
          <textarea
            className={styles.textarea}
            rows={3}
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            placeholder="Enter post text..."
          />
        </label>
        {submitError && <ErrorMessage message={submitError} />}
        <div>
          <Button type="submit" variant="primary" size="md" disabled={isAddDisabled}>
            {submitting ? 'Adding...' : 'Add post'}
          </Button>
        </div>
      </form>

      <div className={styles.controls}>
        <SearchInput
          label="Search posts by title"
          value={search}
          onChange={handleSearchChange}
          placeholder="Type a keyword..."
        />
      </div>

      {loading && <Spinner label="Loading posts..." />}

      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          {visiblePosts.length === 0 ? (
            <p className={styles.empty}>No posts found</p>
          ) : (
            <Accordion>
              {visiblePosts.map((post) => {
                const isDeleting = deletingIds.includes(post.id);
                const postError = deleteErrors[post.id];
                const itemTitle = post.isNew ? `${post.title} [new]` : post.title;

                return (
                  <AccordionItem key={post.id} title={itemTitle}>
                    <p className={styles.postBody}>{post.body}</p>

                    <div className={styles.postActions}>
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeletePost(post.id)}
                        disabled={isDeleting}
                      >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                      </Button>
                    </div>

                    {postError && <ErrorMessage message={postError} />}

                    <PostComments postId={post.id} />
                  </AccordionItem>
                );
              })}
            </Accordion>
          )}

          {filteredPosts.length > 0 && (
            <div className={styles.pagination}>
              <ButtonGroup size="sm" variant="secondary">
                <Button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage <= 1}
                >
                  Previous
                </Button>
                <Button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage >= totalPages}
                >
                  Next
                </Button>
              </ButtonGroup>
              <span className={styles.pageInfo}>
                Page {currentPage} of {totalPages}
              </span>
            </div>
          )}
        </>
      )}
    </Card>
  );
}
