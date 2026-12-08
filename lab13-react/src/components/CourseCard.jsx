import { memo } from 'react';
import { formatPrice } from '../utils/format';
import Button from './ui/Button';

// memo: React skips re-rendering this card when its props are the same as last time
const CourseCard = memo(function CourseCard({ course, onAdd }) {
  const { title, category, level, price, rating, hours, students } = course;

  return (
    <article className="card">
      <span className="tag">{category}</span>
      <h2>{title}</h2>
      <p className="muted">
        {level} &bull; {hours} hours
      </p>
      <p className="muted">
        Rating {rating.toFixed(1)} &bull; {students.toLocaleString()} students
      </p>
      <div className="card-footer">
        <strong>{formatPrice(price)}</strong>
        <Button size="sm" onClick={() => onAdd(course)}>
          Add to cart
        </Button>
      </div>
    </article>
  );
});

export default CourseCard;
