import Button from './ui/Button';
import Card from './ui/Card';
import Tabs, { Tab } from './ui/Tabs';
import ProfileInfo from './ProfileInfo';
import UserPosts from './UserPosts';
import UserTodos from './UserTodos';

function UserDetails({ user, isFavorite, onToggleFavorite, onBack }) {
  const footer = (
    <Button variant={isFavorite ? 'secondary' : 'primary'} onClick={() => onToggleFavorite(user.id)}>
      {isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    </Button>
  );

  return (
    <div>
      <p>
        <Button variant="secondary" onClick={onBack}>
          Back to the list
        </Button>
      </p>

      <Card title={user.name} highlighted={isFavorite} footer={footer}>
        {/* Tabs reads the "label" prop of each Tab child */}
        <Tabs>
          <Tab label="Profile">
            <ProfileInfo user={user} />
          </Tab>
          <Tab label="Posts">
            <UserPosts userId={user.id} />
          </Tab>
          <Tab label="Todos">
            <UserTodos userId={user.id} />
          </Tab>
        </Tabs>
      </Card>
    </div>
  );
}

export default UserDetails;
