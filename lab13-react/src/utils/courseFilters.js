// A pure function: the same inputs always give the same output, so it is safe to memoize.
export function filterAndSort(courses, query, category, sort) {
  const text = query.trim().toLowerCase();

  const filtered = courses.filter((course) => {
    const matchesText = course.title.toLowerCase().includes(text) || course.category.toLowerCase().includes(text);
    const matchesCategory = category === 'All' || course.category === category;
    return matchesText && matchesCategory;
  });

  // sort() changes the array it is called on, so we sort the new array created by filter()
  switch (sort) {
    case 'price-asc':
      return filtered.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return filtered.sort((a, b) => b.price - a.price);
    case 'rating':
      return filtered.sort((a, b) => b.rating - a.rating);
    case 'popular':
    default:
      return filtered.sort((a, b) => b.students - a.students);
  }
}
