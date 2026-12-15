import { useForm } from '../hooks/useForm';
import Field from './Field';
import RadioGroup from './RadioGroup';
import { FORMATS, GENRES, validateBook } from '../utils/bookForm';

const MAX_DESC = 300;

// One form for BOTH "add" and "edit": only the initial values differ
export default function BookForm({ initialValues, submitLabel, onSubmit }) {
  const form = useForm(initialValues, validateBook);
  const { values, getError, handleChange, handleBlur } = form;
  const bind = { onChange: handleChange, onBlur: handleBlur };

  return (
    <form className="form" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <Field label="Title" error={getError('title')}>
        {(p) => <input {...p} name="title" value={values.title} {...bind} />}
      </Field>

      <Field label="Author" error={getError('author')}>
        {(p) => <input {...p} name="author" value={values.author} {...bind} />}
      </Field>

      <Field label="Genre" error={getError('genre')}>
        {(p) => (
          <select {...p} name="genre" value={values.genre} {...bind}>
            <option value="">-- Select genre --</option>
            {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        )}
      </Field>

      <div className="row3">
        <Field label="Year" error={getError('year')}>
          {(p) => <input {...p} name="year" type="number" value={values.year} {...bind} />}
        </Field>
        <Field label="Pages" error={getError('pages')}>
          {(p) => <input {...p} name="pages" type="number" value={values.pages} {...bind} />}
        </Field>
        <Field label="Rating (0-5)" error={getError('rating')}>
          {(p) => <input {...p} name="rating" type="number" step="0.1" value={values.rating} {...bind} />}
        </Field>
      </div>

      <RadioGroup legend="Format" name="format" options={FORMATS} value={values.format}
        error={getError('format')} {...bind} />

      <Field label="Description" error={getError('description')}
        hint={`${values.description.length}/${MAX_DESC} characters`}>
        {(p) => <textarea {...p} name="description" rows="4" value={values.description} {...bind} />}
      </Field>

      <label className="inline">
        <input type="checkbox" name="available" checked={values.available} onChange={handleChange} />
        Available for borrowing
      </label>

      <div className="actions">
        <button type="submit" className="btn primary">{submitLabel}</button>
        <button type="button" className="btn" onClick={() => form.reset()}>Reset</button>
      </div>
    </form>
  );
}
