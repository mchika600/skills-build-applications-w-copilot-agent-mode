import { useEffect, useState, type ReactNode } from 'react';
import { getJson } from '../api/client.js';

type Props = {
  title: string;
  description: string;
  endpoint: string;
  collection: string;
  emptyText: string;
  renderItem: (item: Record<string, unknown>, index: number) => ReactNode;
};

export function CapabilityCard({ title, description, endpoint, collection, emptyText, renderItem }: Props) {
  const [items, setItems] = useState<Record<string, unknown>[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    getJson<Record<string, unknown>>(endpoint)
      .then((data) => {
        if (!active) return;
        const values = data[collection];
        setItems(Array.isArray(values) ? values as Record<string, unknown>[] : []);
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setError(reason instanceof Error ? reason.message : 'Unable to load data');
      });

    return () => {
      active = false;
    };
  }, [endpoint, collection]);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">{title}</h2>
        <p>{description}</p>
        {error && <p className="alert alert-danger" role="alert">Unable to load {title}: {error}</p>}
        {!error && items === null && <p role="status">Loading {title.toLowerCase()}...</p>}
        {!error && items !== null && items.length === 0 && <p>{emptyText}</p>}
        {!error && items !== null && items.length > 0 && (
          <ul className="list-group list-group-flush">
            {items.map((item, index) => (
              <li className="list-group-item" key={index}>{renderItem(item, index)}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
