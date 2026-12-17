import { Link as RouterLink } from "react-router-dom";

export function Link({ href, onClick, onNavigate, ...props }) {
  const internal = href.startsWith("/") && !href.startsWith("//");
  function handleClick(event) {
    onClick?.(event);
    if (
      !event.defaultPrevented &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey &&
      (!props.target || props.target === "_self") &&
      props.download == null
    ) {
      onNavigate?.(event);
    }
  }
  return internal ? (
    <RouterLink {...props} to={href} onClick={handleClick} />
  ) : (
    <a {...props} href={href} onClick={handleClick} />
  );
}
