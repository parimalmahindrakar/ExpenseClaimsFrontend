import { useEffect, useState } from "react";
import { fetchLimits } from "../api";

const rupees = (amount) => `₹${amount.toLocaleString("en-IN")}`;

export default function LimitsTable() {
  const [limits, setLimits] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLimits()
      .then(setLimits)
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="error" role="alert">{error}</p>;
  if (!limits) return <p className="muted">Loading limits…</p>;

  return (
    <section className="card">
      <h2>Yearly limits</h2>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th className="num">Yearly limit</th>
            <th className="num">Remaining</th>
          </tr>
        </thead>
        <tbody>
          {limits.map((limit) => (
            <tr key={limit.category_id}>
              <td>{limit.category_name}</td>
              <td className="num">{rupees(limit.yearly_limit)}</td>
              <td className="num">
                <strong>{rupees(limit.remaining_limit)}</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
