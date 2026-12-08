import { Children, cloneElement } from 'react';

// 1. A component that works with its children as DATA
function Gallery({ children }) {
  const items = Children.toArray(children); // always an array (a single child or many)
  return (
    <div>
      <p>This gallery has {Children.count(children)} item(s).</p>
      <ul>
        {Children.map(children, (child, index) => (
          <li>
            #{index + 1}: {child}
          </li>
        ))}
      </ul>
      <p>First item: {items[0]}</p>
    </div>
  );
}

// 2. A component that READS a property of each child (child.props.title)
function Contents({ children }) {
  return (
    <ol>
      {Children.map(children, (child) => (
        <li>{child.props.title}</li>
      ))}
    </ol>
  );
}

function Section({ title, children }) {
  return (
    <section>
      <h4>{title}</h4>
      {children}
    </section>
  );
}

// 3. A component that ADDS props to its children with cloneElement
function ButtonGroup({ children, color = 'steelblue' }) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {Children.map(children, (child) =>
        cloneElement(child, {
          style: { background: color, color: 'white', border: 'none', padding: '6px 12px', borderRadius: 6 },
        }),
      )}
    </div>
  );
}

function ChildrenDemo() {
  return (
    <div>
      <Gallery>
        <span>Photo A</span>
        <span>Photo B</span>
        <span>Photo C</span>
      </Gallery>

      <Contents>
        <Section title="Introduction">Welcome.</Section>
        <Section title="Main part">The details.</Section>
        <Section title="Conclusion">Goodbye.</Section>
      </Contents>

      <ButtonGroup color="seagreen">
        <button>Save</button>
        <button>Cancel</button>
      </ButtonGroup>
    </div>
  );
}

export default ChildrenDemo;
