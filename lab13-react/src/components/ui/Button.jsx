// variant: 'primary' | 'secondary' | 'ghost' | 'danger'      size: 'sm' | 'md'
function Button({ children, variant = 'primary', size = 'md', className = '', type = 'button', ...rest }) {
  const classes = ['btn', `btn-${variant}`, `btn-${size}`, className].filter(Boolean).join(' ');
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;
