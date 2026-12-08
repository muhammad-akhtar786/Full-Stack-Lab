import { useMemo, useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateTasks, PRIORITY_WEIGHT } from '../utils/taskGenerator';
import Button from './ui/Button';
import SelectField from './ui/SelectField';
import TextField from './ui/TextField';

const PRIORITY_FILTER_OPTIONS = [
  { value: 'all', label: 'All priorities' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

const SORT_OPTIONS = [
  { value: 'title', label: 'Sort by title' },
  { value: 'priority', label: 'Sort by priority' },
];

function LargeCatalogDemo() {
  const [allTasks] = useState(() => generateTasks(5000));
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);
  const [priorityFilter, setPriorityFilter] = useLocalStorage(
    'planner_catalog_priority',
    'all',
  );
  const [sortBy, setSortBy] = useState('title');
  const [highlightPanel, setHighlightPanel] = useState(false);

  const isSearching = search !== debouncedSearch;

  const visibleTasks = useMemo(() => {
    console.log('filtering...');
    const query = debouncedSearch.trim().toLowerCase();

    const filtered = allTasks.filter((task) => {
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) {
        return false;
      }
      if (query && !task.title.toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'priority') {
        return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      }
      return a.title.localeCompare(b.title);
    });

    return sorted.slice(0, 50);
  }, [allTasks, debouncedSearch, priorityFilter, sortBy]);

  return (
    <section
      className={`card catalog-demo ${highlightPanel ? 'panel-highlight' : ''}`}
      aria-label="5000-task catalog demo"
    >
      <div className="catalog-header">
        <div>
          <h2>Study Archive (5,000 Generated Tasks)</h2>
          <p className="muted">
            Showing first {visibleTasks.length} matches. Filtering &amp; sorting
            run inside <code>useMemo</code>.
          </p>
        </div>
        <Button
          variant="ghost"
          onClick={() => setHighlightPanel((prev) => !prev)}
        >
          {highlightPanel ? 'Reset panel tint' : 'Toggle panel tint (unrelated)'}
        </Button>
      </div>

      <div className="catalog-controls">
        <TextField
          label="Search 5,000 tasks"
          placeholder="Type to search (debounced 300ms)..."
          value={search}
          onChange={setSearch}
        />
        <SelectField
          label="Priority filter"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          options={PRIORITY_FILTER_OPTIONS}
        />
        <SelectField
          label="Sort by"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          options={SORT_OPTIONS}
        />
      </div>

      {isSearching && <p className="searching-indicator">Searching...</p>}

      <ul className="catalog-list">
        {visibleTasks.map((task) => (
          <li key={task.id} className="catalog-item">
            <span>{task.title}</span>
            <span className={`badge priority-${task.priority}`}>
              {task.priority}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default LargeCatalogDemo;
