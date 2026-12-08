import { useCallback } from 'react';
import { useCart } from '../context/cartContext';
import { useToast } from '../context/toastContext';
import CourseCard from './CourseCard';

function CourseGrid({ courses }) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  // useCallback keeps the SAME function between renders (while addItem and showToast stay the same).
  // Without it, every render would create a new function and memo(CourseCard) would be useless.
  const handleAdd = useCallback(
    (course) => {
      addItem(course);
      showToast(`Added "${course.title}" to the cart`);
    },
    [addItem, showToast],
  );

  if (courses.length === 0) {
    return <p className="empty">No courses match your search.</p>;
  }

  return (
    <section className="grid">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} onAdd={handleAdd} />
      ))}
    </section>
  );
}

export default CourseGrid;
