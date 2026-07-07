import { STATUS_LABEL } from '../../utils/formatters.js';
import { formatDate } from '../../utils/formatters.js';

export default function RefundTimeline({ history }) {
  return (
    <div className="ps-2">
      {history.map((h, idx) => (
        <div key={idx} className="d-flex gap-3 pb-3 position-relative">
          <div
            className="rounded-circle flex-shrink-0"
            style={{
              width: 12,
              height: 12,
              marginTop: 4,
              background: idx === history.length - 1 ? '#1F6F5C' : '#c9c9c9',
            }}
          />
          {idx !== history.length - 1 && (
            <div
              style={{
                position: 'absolute',
                left: 5,
                top: 16,
                bottom: -4,
                width: 2,
                background: '#e5e5e5',
              }}
            />
          )}
          <div>
            <div className="fw-semibold small">{STATUS_LABEL[h.status]}</div>
            <div className="text-muted small">{h.note}</div>
            <div className="text-muted" style={{ fontSize: 12 }}>{formatDate(h.date)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
