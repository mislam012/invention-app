import { useState } from "react";

export default function Calculator() {
  const [users, setUsers] = useState<number>(0);

  const estimateUsers = (years: number): number => {
    return years * 1000;
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-blue-600 mb-4">Growth Calculator</h2>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={() => setUsers(estimateUsers(5))}
      >
        Estimate Growth
      </button>
      <p className="mt-4">Estimated Users: {users}</p>
    </div>
  );
}
