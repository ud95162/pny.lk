import { CheckCheck } from "lucide-react";
import React from "react";
import { useFormContext } from "react-hook-form";

const PreferencesDocuments = () => {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext();

  const handleRemoveFile = (field: string) => {
    setValue(field, null);
  };

  const renderFileUpload = (
    field: "businessRegistrationFile" | "companyStampFile",
    label: string,
  ) => {
    const file = watch(field);
    const error = errors[field];

    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
        <div
          onClick={() => document.getElementById(field)?.click()}
          className={`cursor-pointer mt-1 px-6 pt-5 pb-6 border-2 border-dashed rounded-md transition ${
        file
          ? "border-blue-500 bg-blue-50"
          : error
          ? "border-red-400 bg-red-50"
          : "border-gray-300 hover:border-gray-400"
          }`}
        >
          <div className="text-center">
        {!file ? (
          <>
            <svg
          xmlns="http://www.w3.org/2000/svg"
          className="mx-auto h-8 w-8 text-gray-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
            >
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />

          <line x1="15" x2="15" y1="12" y2="18" />
          <line x1="12" x2="18" y1="15" y2="15" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>

            <p className="text-sm text-gray-600 mt-2">
          <span className="font-medium text-blue-600">
            Click to upload
          </span>{" "}
          or drag and drop
            </p>
            <p className="text-xs text-gray-500 mt-1">
          PDF, JPG, or PNG up to 10MB
            </p>
          </>
        ) : (
          <>
            <div className="flex flex-col items-center">
          <CheckCheck className="text-blue-600 mb-2" />
          <div className="text-sm text-gray-700 text-center">
            <strong>{file.name}</strong> (
            {(file.size / 1024 / 1024).toFixed(2)} MB)
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleRemoveFile(field);
            }}
            className="mt-2 px-3 py-1 text-xs bg-white border border-gray-300 rounded hover:bg-gray-50"
          >
            Remove file
          </button>
            </div>
          </>
        )}
          </div>
        </div>
        <input
          id={field}
          type="file"
          className="sr-only"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) => {
        const file = e.target.files?.[0] || null;
        setValue(field, file, { shouldValidate: true });
          }}
        />
        {error && (
          <p className="mt-1 text-sm text-red-600">{error.message as string}</p>
        )}
      </div>
    );
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        4. Preferences & Documents
      </h2>

      <div className="space-y-6">
        {/* Categories */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Preferred Product Categories
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {["Toners", "Ribbons", "Ink Bottles", "Drums", "Others"].map(
              (label) => (
                <div className="flex items-center" key={label}>
                  <input
                    id={label}
                    type="checkbox"
                    value={label}
                    {...register("preferredCategories")}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor={label} className="ml-2 text-sm text-gray-700">
                    {label}
                  </label>
                </div>
              )
            )}
          </div>
        </div>

        {/* Business Reg File */}
        {renderFileUpload(
          "businessRegistrationFile",
          "Upload Business Registration Copy"
        )}

        {/* Company Stamp File */}
        {renderFileUpload("companyStampFile", "Upload Company Stamp")}
      </div>
    </div>
  );
};

export default PreferencesDocuments;
