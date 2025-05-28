import React from "react";
import { ChevronRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Breadcrumb = () => {
  const location = useLocation();
  const paths = location.pathname.split("/").filter(Boolean); // split and remove empty

  const crumbs = paths.map((segment, index) => {
    const to = "/" + paths.slice(0, index + 1).join("/");
    const label = segment.charAt(0).toUpperCase() + segment.slice(1);
    const isLast = index === paths.length - 1;

    return (
      <div key={to} className="flex items-center">
        {!isLast ? (
          <Link
            to={to}
            className="text-gray-500 hover:text-blue-600 transition text-sm"
          >
            {label}
          </Link>
        ) : (
          <span className="text-gray-800 font-medium text-sm">{label}</span>
        )}
        {!isLast && <ChevronRight className="mx-2 w-4 h-4 text-gray-400" />}
      </div>
    );
  });

  return (
    <nav className=" py-3 px-8 md:px-16 rounded-md mb-6">
      <div className="flex items-center text-sm text-gray-600">
        <Link to="/" className="hover:text-blue-600 text-sm">
          Home
        </Link>
        {paths.length > 0 && <ChevronRight className="mx-2 w-4 h-4 text-gray-400" />}
        {crumbs}
      </div>
    </nav>
  );
};

export default Breadcrumb;
