import Button from "./Button";

export function Message({ icon: Icon, title, text, action, onAction }) {
  return (
    <div className="empty-state">
      {Icon && <Icon size={34} />}
      <h3>{title}</h3>
      <p>{text}</p>
      {action && (
        <Button variant="secondary" onClick={onAction}>
          {action}
        </Button>
      )}
    </div>
  );
}
