import { Link, useParams, useLocation, useSearchParams } from 'react-router-dom';

const topics = ['routes', 'links', 'params', 'search-params'];

export function RouterDemoIndex() {
  return (
    <section>
      <h2>Router demo</h2>
      <p>Each link below changes only the URL and the matched element. The page does not reload.</p>
      <ul>
        {topics.map((t) => <li key={t}><Link to={`/examples/router/${t}`}>{t}</Link></li>)}
      </ul>
    </section>
  );
}

export function RouterDemoTopic() {
  const { topic } = useParams();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') ?? 'info';
  return (
    <section>
      <h2>Topic: {topic}</h2>
      <p>pathname: <code>{location.pathname}</code> &middot; search: <code>{location.search || '(none)'}</code></p>
      <div className="actions">
        <button className="btn small" onClick={() => setParams({ tab: 'info' })}>tab=info</button>
        <button className="btn small" onClick={() => setParams({ tab: 'code' })}>tab=code</button>
      </div>
      <p>Current tab: <strong>{tab}</strong></p>
      <Link to="/examples/router">&larr; All topics</Link>
    </section>
  );
}
