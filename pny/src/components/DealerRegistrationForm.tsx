"use client";

import React, { useState} from "react";
import { useForm, FormProvider, SubmitHandler } from "react-hook-form";
import BusinessInformation from "./form-sections/BusinessInformation";
import ContactPersonDetails from "./form-sections/ContactPersonDetails";
import OperationalDetails from "./form-sections/OperationalDetails";
import PreferencesDocuments from "./form-sections/PreferencesDocuments";
import AgreementSubmission from "./form-sections/AgreementSubmission";
import FormProgress from "../components/FormProgress";
import SuccessMsgModal from "../components/SuccessMsgModal";
import { useRouter } from "next/navigation";

type FormValues = {
  companyName: string;
  businessRegistrationNumber: string;
  businessType: string;
  businessNature: string;
  businessAddress: string;
  district: string;
  contactNumber: string;
  email: string;
  contactPersonName: string;
  designation: string;
  mobileNumber: string;
  whatsappNumber: string;
  contactPersonEmail: string;
  yearsInBusiness: string;
  sellsTonerOrPrinterAccessories: string;
  currentBrands: string;
  expectedPurchaseVolume: string;
  storeType: string[];
  preferredCategories: string[];
  businessRegistrationFile: File | null;
  companyStampFile: File | null;
  agreeTerms: boolean;
  confirmInformation: boolean;
};

const DealerRegistrationForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [maxVisitedStep, setMaxVisitedStep] = useState(0);

  const router = useRouter();

  const methods = useForm<FormValues>({
    mode: "onChange",
    defaultValues: {
      companyName: "",
      businessRegistrationNumber: "",
      businessType: "",
      businessNature: "",
      businessAddress: "",
      district: "",
      contactNumber: "",
      email: "",
      contactPersonName: "",
      designation: "",
      mobileNumber: "",
      whatsappNumber: "",
      contactPersonEmail: "",
      yearsInBusiness: "",
      sellsTonerOrPrinterAccessories: "",
      currentBrands: "",
      expectedPurchaseVolume: "",
      storeType: [],
      preferredCategories: [],
      businessRegistrationFile: null,
      companyStampFile: null,
      agreeTerms: false,
      confirmInformation: false,
    },
  });

  const steps = [
    { name: "Business Information", component: <BusinessInformation /> },
    { name: "Contact Person Details", component: <ContactPersonDetails /> },
    { name: "Operational Details", component: <OperationalDetails /> },
    { name: "Preferences & Documents", component: <PreferencesDocuments /> },
    { name: "Agreement & Submission", component: <AgreementSubmission /> },
  ];

  const handleNext = async () => {
    const fields = getFieldsForStep(currentStep);
    const isValid = await methods.trigger(fields as (keyof FormValues)[]);
    if (isValid) {
      const next = Math.min(currentStep + 1, steps.length - 1);
      setCurrentStep(next);
      setMaxVisitedStep((prev) => Math.max(prev, next));
      window.scrollTo(0, 0);
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo(0, 0);
  };

  const getFieldsForStep = (step: number) => {
    switch (step) {
      case 0:
        return [
          "companyName",
          "businessRegistrationNumber",
          "businessType",
          "businessNature",
          "businessAddress",
          "district",
          "contactNumber",
          "email",
        ];
      case 1:
        return [
          "contactPersonName",
          "designation",
          "mobileNumber",
          "contactPersonEmail",
        ];
      case 2:
        return [
          "yearsInBusiness",
          "sellsTonerOrPrinterAccessories",
          "expectedPurchaseVolume",
          "storeType",
          "currentBrands",
        ];
      case 3:
        return ["businessRegistrationFile", "preferredCategories"];
      case 4:
        return ["agreeTerms", "confirmInformation"];
      default:
        return [];
    }
  };

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    const toBase64 = (file: File | null): Promise<string | null> => {
      return new Promise((resolve, reject) => {
        if (!file) return resolve(null);
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
          const result = reader.result as string;
          const base64 = result.split(",")[1];
          resolve(base64);
        };
        reader.onerror = (error) => reject(error);
      });
    };

    try {
      const [businessFile, stampFile] = await Promise.all([
        toBase64(data.businessRegistrationFile),
        toBase64(data.companyStampFile),
      ]);

      const payload = {
        ...data,
        businessRegistrationFileBase64: businessFile,
        businessRegistrationFileName: data.businessRegistrationFile?.name,
        businessRegistrationFileType: data.businessRegistrationFile?.type,
        companyStampFileBase64: stampFile,
        companyStampFileName: data.companyStampFile?.name,
        companyStampFileType: data.companyStampFile?.type,
      };

      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setIsModalOpen(true);
      } else {
        alert("❌ Failed to send email. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("❌ Something went wrong. Please check console.");
    }
  };

  return (
    <div className="bg-white shadow-2xl rounded-lg overflow-hidden">
      <FormProgress
        currentStep={currentStep}
        steps={steps}
        goToStep={(step) => setCurrentStep(step)}
        maxVisitedStep={maxVisitedStep}
      />
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)} className="p-6">
          {steps[currentStep].component}
          <div className="mt-8 flex flex-col space-y-4">
            {currentStep < steps.length - 1 ? (
              <div className="flex justify-between">
                {currentStep > 0 && (
                  <button
                    type="button"
                    onClick={handlePrevious}
                    className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Previous
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNext}
                  className="ml-auto px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Next
                </button>
              </div>
            ) : (
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Previous
                </button>
                <button
                  type="submit"
                  disabled={methods.formState.isSubmitting}
                  className={`ml-auto px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ${methods.formState.isSubmitting ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {methods.formState.isSubmitting ? "Submitting..." : "Submit Registration"}
                </button>
              </div>
            )}
          </div>
        </form>
      </FormProvider>

      <SuccessMsgModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setCurrentStep(0);
          methods.reset();
          router.push("/"); 
        }}
      />
    </div>
  );
};

export default DealerRegistrationForm;
