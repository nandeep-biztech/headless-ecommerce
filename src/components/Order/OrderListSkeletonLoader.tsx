import { generateUUID } from "@/utils/helpers";

interface Props {
  isForListing: boolean;
}
export const OrderListSkeletonLoader = ({ isForListing }: Props) => {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full table-auto">
        <thead>
          <tr>
            <th className="border-b-2 py-4 px-2 leading-7 first:ps-0 last:pe-0 lg:w-60">
              <div className="skeleton w-full h-7 rounded-lg"></div>
            </th>
            <th className="border-b-2 py-4 px-2 leading-7 first:ps-0 last:pe-0">
              <div className="skeleton w-full h-7 rounded-lg"></div>
            </th>
            <th className="border-b-2 py-4 px-2 leading-7 first:ps-0 last:pe-0">
              <div className="skeleton w-full h-7 rounded-lg"></div>
            </th>
            <th className="border-b-2 py-4 px-2 leading-7 first:ps-0 last:pe-0">
              <div className="skeleton w-full h-7 rounded-lg"></div>
            </th>
            <th className="border-b-2 py-4 px-2 leading-7 first:ps-0 last:pe-0">
              <div className="skeleton w-full h-7 rounded-lg"></div>
            </th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: isForListing ? 10 : 5 }, () => generateUUID()).map((id) => (
            <tr key={id}>
              <td className="py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b lg:w-60">
                <div className="skeleton w-full h-7 rounded-lg"></div>
              </td>
              <td className="py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b">
                <div className="skeleton w-full h-7 rounded-lg"></div>
              </td>
              <td className="py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b">
                <div className="skeleton w-full h-7 rounded-lg"></div>
              </td>
              <td className="py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b">
                <div className="skeleton w-full h-7 rounded-lg"></div>
              </td>
              <td className="py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b">
                <div className="skeleton w-full h-7 rounded-lg"></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
