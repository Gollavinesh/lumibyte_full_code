export default function TableResponse({ data }) {
  if (!data || data.length === 0) return null;
  return (
    <table className="w-full border mt-4">
      <thead>
        <tr>
          {Object.keys(data[0]).map((key) => (
            <th key={key} className="border p-2 bg-gray-300 dark:bg-gray-700 text-left">
              {key}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            {Object.values(row).map((val, j) => (
              <td key={j} className="border p-2">{val}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
