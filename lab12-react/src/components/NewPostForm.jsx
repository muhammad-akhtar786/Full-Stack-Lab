import { useState } from 'react';
import { API_URL } from '../config';
import Button from './ui/Button';
import ErrorMessage from './ui/ErrorMessage';
import styles from './NewPostForm.module.css';

// A form with controlled inputs that sends data to the API with POST
function NewPostForm({ userId, onCreated }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'saving' | 'error'
  const [error, setError] = useState('');

  const canSubmit = title.trim() !== '' && body.trim() !== '' && status !== 'saving';

  const handleSubmit = async (event) => {
    event.preventDefault(); // stop the browser from reloading the page
    setStatus('saving');
    setError('');

    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim(), body: body.trim(), userId }),
      });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

      const createdPost = await response.json(); // the API answers with the created object
      onCreated(createdPost); // tell the parent
      setTitle('');
      setBody('');
      setStatus('idle');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        Title
        <input
          className={styles.input}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Post title"
        />
      </label>
      <label className={styles.field}>
        Text
        <input
          className={styles.input}
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="What do you want to say?"
        />
      </label>
      {status === 'error' && <ErrorMessage message={error} />}
      <div>
        <Button type="submit" disabled={!canSubmit}>
          {status === 'saving' ? 'Saving...' : 'Add post'}
        </Button>
      </div>
    </form>
  );
}

export default NewPostForm;
