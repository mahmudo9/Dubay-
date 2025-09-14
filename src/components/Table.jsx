import Image from "next/image";
import React from "react";

const servicesData = [
  {
    title: "Mortgage Registration",
    description: "A person applying for a mortgage in the United Arab Emirates must meet the following requirements",
    image: "/props.png",
  },
  {
    title: "Mortgage Registration",
    description: "",
    image: "/props.png",
  },
  {
    title: "Mortgage Registration",
    description: "",
    image: "/props.png",
  },
];

const TableRow = ({ text, complete, partial }) => (
  <tr className="border-b border-gray-700">
    <td className="py-3 px-4 font-medium text-gray-300">{text}</td>
    <td className="text-center text-yellow-400">{complete ? "✓" : ""}</td>
    <td className="text-center text-yellow-400">{partial ? "✓" : ""}</td>
  </tr>
);

const ServiceTable = () => {
  return (
    <div className="bg-[#1e1e1e] text-gray-300 px-5 py-10 max-w-7xl mx-auto">
      <table className="w-full text-sm border-collapse">
        <thead className="bg-yellow-400 text-gray-900">
          <tr>
            <th className="text-left py-3 px-4">Included in the package</th>
            <th className="text-center py-3 px-4">Complete management</th>
            <th className="text-center py-3 px-4">Partial control</th>
          </tr>
        </thead>
        <tbody>
          <TableRow text="Real estate advertising" complete partial />
          <TableRow text="Search for tenants" complete partial />
          <TableRow text="Conclusion of a lease agreement" complete partial />
          <TableRow text="Getting paid" complete partial />
          <TableRow text="Key handover" complete partial />
          <TableRow text="Payment processing" complete partial />
          <TableRow text="Dealing with repair requests" complete partial />
          <TableRow text="DEWA connection (electricity/water)" complete partial={false} />
          <TableRow text="Registration of the rental agreement Ejari" complete partial={false} />
          <TableRow text="Separate administrator" complete={false} partial />
          <TableRow text="Detailed inspection of the object" complete={false} partial />
          <TableRow text="Property preparation before arrival" complete={false} partial />
          <TableRow text="Reporting" complete={false} partial />
          <TableRow text="Repair Request Management" complete={false} partial />
          <TableRow text="Repair management" complete={false} partial />
        </tbody>
      </table>

      <div className="mt-14 flex flex-col md:flex-row md:justify-between md:items-center gap-8">
        <h2 className="text-white text-2xl font-semibold">We will also propose</h2>
        <a href="#" className="text-yellow-400 hover:underline whitespace-nowrap">
          View all services &gt;
        </a>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {servicesData.map((service, i) => (
          <div key={i} className={`relative group cursor-pointer ${i === 1 ? "bg-yellow-400" : "bg-transparent"}`}>
            <div className="relative w-full h-48 md:h-60">
              {service.image && (
                <Image
                  src={service.image}
                  alt={service.title}
                  layout="fill"
                  objectFit="cover"
                  className={`${i === 1 ? "opacity-100" : "group-hover:opacity-75"} transition-opacity duration-300`}
                />
              )}
            </div>
            <div className={`p-4 ${i === 1 ? "text-gray-900" : "text-white absolute bottom-4 left-4"}`}>
              <h3 className="text-lg font-bold">{service.title}</h3>
              {service.description && <p className="mt-2 text-sm">{service.description}</p>}
              {i === 1 && (
                <button className="mt-3 font-semibold underline flex items-center gap-1">
                  Learn more &gt;
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceTable;
