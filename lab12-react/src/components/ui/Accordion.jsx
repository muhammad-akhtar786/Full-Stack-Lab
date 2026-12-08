import { Children, useState } from 'react';
import styles from './Accordion.module.css';

export function AccordionItem({ children }) {
  return <div className={styles.content}>{children}</div>;
}

export function Accordion({ children }) {
  const [openIndex, setOpenIndex] = useState(null);
  const items = Children.toArray(children);

  function handleToggle(index) {
    setOpenIndex((current) => (current === index ? null : index));
  }

  return (
    <div className={styles.accordion}>
      {items.map((child, index) => {
        const isOpen = openIndex === index;
        const title = child.props?.title ?? `Item ${index + 1}`;
        return (
          <div key={child.key ?? index} className={styles.item}>
            <button
              type="button"
              className={styles.header}
              aria-expanded={isOpen}
              onClick={() => handleToggle(index)}
            >
              <span className={styles.title}>{title}</span>
              <span className={styles.indicator}>{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && child}
          </div>
        );
      })}
    </div>
  );
}
