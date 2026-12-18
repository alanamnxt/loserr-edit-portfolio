import useInView from '../hooks/useInView';

// Fade + rise when scrolled into view.
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal${inView ? ' is-in' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--d': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Masked line-by-line text reveal for headlines. Pass each line as an array item.
export function RevealLines({ as: Tag = 'h2', lines, className = '', delay = 0, ...rest }) {
  const [ref, inView] = useInView({ threshold: 0.2 });
  return (
    <Tag
      ref={ref}
      className={`${className}${inView ? ' is-in' : ''}`}
      style={{ '--d': `${delay}ms` }}
      {...rest}
    >
      {lines.map((line, i) => (
        <span className="rl" key={i}>
          <span className="rl__in" style={{ '--i': i }}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
