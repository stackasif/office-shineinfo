
import { Eye } from "lucide-react";

export default function BrandsTable({ brands }) {
  const getStatusStyle = (status) => {
    switch (status) {
      case "Active":
        return "bg-[#E1E9DC] text-[#526B48]";

      case "Pending":
        return "bg-[#F3EAD5] text-[#98783D]";

      case "Suspended":
        return "bg-[#F0DEDA] text-[#A45E50]";

      default:
        return "bg-[#E3E0D5] text-[#777368]";
    }
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[850px] text-left">

        {/* Table Heading */}
        <thead>
          <tr className="border-b border-[#D4D0C3] bg-[#E3E0D5]">
            <th className="px-5 py-4 text-xs font-semibold text-[#777368]">
              Brand
            </th>

            <th className="px-5 py-4 text-xs font-semibold text-[#777368]">
              Email
            </th>

            <th className="px-5 py-4 text-xs font-semibold text-[#777368]">
              Category
            </th>

            <th className="px-5 py-4 text-xs font-semibold text-[#777368]">
              Joined Date
            </th>

            <th className="px-5 py-4 text-xs font-semibold text-[#777368]">
              Status
            </th>

            <th className="px-5 py-4 text-xs font-semibold text-[#777368]">
              Action
            </th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {brands.length > 0 ? (
            brands.map((brand) => (
              <tr
                key={brand.id}
                className="border-b border-[#D4D0C3] last:border-b-0 hover:bg-[#EAE7DC] transition-colors"
              >
                {/* Brand Name */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCD9CE] text-xs font-semibold text-[#22201E]">
                      {brand.initials}
                    </div>

                    <span className="text-sm font-medium text-[#22201E]">
                      {brand.name}
                    </span>
                  </div>
                </td>

                {/* Email */}
                <td className="px-5 py-4 text-sm text-[#777368]">
                  {brand.email}
                </td>

                {/* Category */}
                <td className="px-5 py-4 text-sm text-[#22201E]">
                  {brand.category}
                </td>

                {/* Joined Date */}
                <td className="px-5 py-4 text-sm text-[#777368]">
                  {brand.joined}
                </td>

                {/* Status */}
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                      brand.status
                    )}`}
                  >
                    {brand.status}
                  </span>
                </td>

                {/* Action */}
                <td className="px-5 py-4">
                  <button
                    type="button"
                    title="View Brand"
                    className="rounded-lg p-2 text-[#777368] transition-colors hover:bg-[#DCD9CE] hover:text-[#22201E]"
                  >
                    <Eye size={17} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                className="px-5 py-10 text-center text-sm text-[#777368]"
              >
                No brands found.
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
}
