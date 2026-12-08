import { useState } from 'react';
import Button from './ui/Button';
import styles from './PostItem.module.css';

// Every PostItem keeps its OWN "expanded" state
function PostItem({ post, isNew = false }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className={styles.post}>
      <h4 className={styles.title}>
        {post.title}
        {isNew && <span className={styles.new}>new</span>}
      </h4>
      {expanded && <p className={styles.body}>{post.body}</p>}
      <Button variant="ghost" size="sm" aria-expanded={expanded} onClick={() => setExpanded((current) => !current)}>
        {expanded ? 'Hide text' : 'Read text'}
      </Button>
    </article>
  );
}

export default PostItem;
