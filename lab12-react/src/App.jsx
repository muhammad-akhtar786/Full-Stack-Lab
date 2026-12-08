import TaskManager from './components/TaskManager';
import PostsPage from './components/PostsPage';
import UsersSection from './components/UsersSection';
import Button from './components/ui/Button';
import Card from './components/ui/Card';

export default function App() {
  return (
    <main
      style={{
        padding: '2rem',
        fontFamily: 'system-ui, sans-serif',
        maxWidth: '900px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
      }}
    >
      <h1 style={{ textAlign: 'center', margin: 0 }}>Lab 12: Post Explorer</h1>

      <TaskManager />

      <PostsPage />

      <UsersSection />

      <Card
        title="Reusable UI Components Showcase"
        footer={<span>Card footer slot example</span>}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <Button variant="primary" size="sm">Primary sm</Button>
            <Button variant="primary" size="md">Primary md</Button>
            <Button variant="secondary" size="sm">Secondary sm</Button>
            <Button variant="secondary" size="md">Secondary md</Button>
            <Button variant="danger" size="sm">Danger sm</Button>
            <Button variant="danger" size="md">Danger md</Button>
          </div>
        </div>
      </Card>
    </main>
  );
}
