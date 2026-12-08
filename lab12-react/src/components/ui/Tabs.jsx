import { Children, useState } from 'react';
import styles from './Tabs.module.css';

/**
 * <Tab> does nothing by itself. It is only a container that carries a "label" prop.
 * The <Tabs> parent READS that prop from each child (child.props.label).
 */
export function Tab({ children }) {
  return <>{children}</>;
}

function Tabs({ children, initialIndex = 0 }) {
  // Children.toArray() turns the children into a real array and adds keys
  const tabs = Children.toArray(children);
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  return (
    <div>
      <div className={styles.list} role="tablist">
        {tabs.map((tab, index) => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={index === activeIndex}
            className={`${styles.tab} ${index === activeIndex ? styles.active : ''}`}
            onClick={() => setActiveIndex(index)}
          >
            {/* Accessing a CHILD's property */}
            {tab.props.label}
          </button>
        ))}
      </div>

      {/* Only the active child is rendered, so inactive tabs do no work (and no fetching) */}
      <div role="tabpanel">{tabs[activeIndex]}</div>
    </div>
  );
}

export default Tabs;
