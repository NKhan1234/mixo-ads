export function CampaignTable({ campaigns, isLoading }) {
  if (isLoading) {
    return (
      <div className="py-10 text-center text-gray-500">
        Loading campaigns...
      </div>
    );
  }

  if (!campaigns || campaigns.length === 0) {
    return (
      <div className="py-10 text-center text-gray-500">No campaigns found.</div>
    );
  }

  const statusStyles = {
    active: "bg-green-100 text-green-700",
    completed: "bg-blue-100 text-blue-700",
    paused: "bg-yellow-100 text-yellow-700",
    failed: "bg-red-100 text-red-700",
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full border-collapse text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">
              Campaign Name
            </th>
            <th className="px-4 py-3 text-left font-semibold text-gray-700">
              Status
            </th>
            <th className="px-4 py-3 text-right font-semibold text-gray-700">
              Impressions
            </th>
            <th className="px-4 py-3 text-right font-semibold text-gray-700">
              Clicks
            </th>
            <th className="px-4 py-3 text-right font-semibold text-gray-700">
              CTR
            </th>
            <th className="px-4 py-3 text-right font-semibold text-gray-700">
              Spend
            </th>
            <th className="px-4 py-3 text-right font-semibold text-gray-700">
              Start Date
            </th>
          </tr>
        </thead>

        <tbody>
          {campaigns.map((campaign) => (
            <tr
              key={campaign.id}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="px-4 py-3 font-medium text-gray-900">
                {campaign.name}
              </td>

              <td className="px-4 py-3">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                    statusStyles[campaign.status] || "bg-gray-100 text-gray-600"
                  }`}
                >
                  {campaign.status.charAt(0).toUpperCase() +
                    campaign.status.slice(1)}
                </span>
              </td>

              <td className="px-4 py-3 text-right text-gray-700">
                {campaign.impressions.toLocaleString()}
              </td>

              <td className="px-4 py-3 text-right text-gray-700">
                {campaign.clicks.toLocaleString()}
              </td>

              <td className="px-4 py-3 text-right text-gray-700">
                {(campaign.ctr * 100).toFixed(2)}%
              </td>

              <td className="px-4 py-3 text-right text-gray-700">
                ${campaign.spend.toLocaleString()}
              </td>

              <td className="px-4 py-3 text-right text-gray-700">
                {new Date(campaign.startDate).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
