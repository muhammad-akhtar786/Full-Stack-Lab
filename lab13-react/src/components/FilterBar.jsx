import { categories } from '../data/courses';
import SelectField from './ui/SelectField';
import TextField from './ui/TextField';

const categoryOptions = [{ value: 'All', label: 'All categories' }, ...categories.map((name) => ({ value: name, label: name }))];

const sortOptions = [
  { value: 'popular', label: 'Most popular' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
];

function FilterBar({ query, onQueryChange, category, onCategoryChange, sort, onSortChange, searchRef }) {
  return (
    <div className="filter-bar">
      <TextField
        label="Search courses (press / to focus)"
        value={query}
        onChange={onQueryChange}
        placeholder="Name or category"
        ref={searchRef}
      />
      <SelectField label="Category" value={category} onChange={onCategoryChange} options={categoryOptions} />
      <SelectField label="Sort by" value={sort} onChange={onSortChange} options={sortOptions} />
    </div>
  );
}

export default FilterBar;
