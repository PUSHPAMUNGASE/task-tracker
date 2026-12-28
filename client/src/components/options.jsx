export const STATUS = { todo: 'To do', in_progress: 'In progress', done: 'Done' };
export const PRIORITY = { low: 'Low', medium: 'Medium', high: 'High' };
export const toOptions = (map) => Object.entries(map).map(([v, label]) => <option key={v} value={v}>{label}</option>);
