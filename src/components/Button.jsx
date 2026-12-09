import { Link } from "react-router-dom";

// `to` = halaman internal, `href` = tautan luar (tab baru), selain itu tombol biasa.
export default function Button({ to, href, variant = "primary", className = "", children, type = "button", ...rest }) {
  const classes = `btn btn-${variant} ${className}`;
  if (to) return <Link to={to} className={classes} {...rest}>{children}</Link>;
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  return <button type={type} className={classes} {...rest}>{children}</button>;
}
