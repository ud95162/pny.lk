import React from "react";

interface SuccessMsgModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SuccessMsgModal: React.FC<SuccessMsgModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-xs">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 text-center mx-4">
        <h3 className="text-lg font-semibold text-blue-500 mb-6">
          🎉 Success!
        </h3>
        <p className="text-gray-700 mb-6">
          Your submission has been successfully received. Check email.
        </p>
        <button
          onClick={onClose}
          className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default SuccessMsgModal;
