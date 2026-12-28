import { STATUS } from './options.jsx';


export default function Summary({ stats, active, onSelect }) {
  
  const allButton = {
    key: '',
    label: 'All',
    count: stats?.total,
  };

  
  const statusButtons = Object.entries(STATUS).map(([key, label]) => ({
    key,
    label,
    count: stats?.byStatus[key],
  }));

  const buttons = [allButton, ...statusButtons];

  return (
    <nav className="summary" aria-label="Filter by status">
      {buttons.map((button) => (
        <button
          key={button.key}
          aria-pressed={active === button.key}
          onClick={() => onSelect(button.key)}
        >
          <strong>{button.count ?? '–'}</strong>
          {button.label}
        </button>
      ))}
    </nav>
  );
}