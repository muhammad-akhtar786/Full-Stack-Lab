import { Children, cloneElement, isValidElement } from 'react';
import styles from './ButtonGroup.module.css';

export default function ButtonGroup({ size, variant, children }) {
  return (
    <div className={styles.group} role="group">
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const extraProps = {};
        if (size !== undefined) extraProps.size = size;
        if (variant !== undefined) extraProps.variant = variant;
        return cloneElement(child, extraProps);
      })}
    </div>
  );
}
