import React, { useState } from 'react';
import AddDeviceType from './AddDeviceType';
import AddNewDevice from './AddNewDevice';

interface DeviceManagerProps {
  onClose: () => void;
  defaultTab?: 'type' | 'device';
}

const DeviceManager: React.FC<DeviceManagerProps> = ({
  onClose,
  defaultTab = 'type',
}) => {
  const [activeTab, setActiveTab] = useState<'type' | 'device'>(defaultTab);

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[#162345] rounded-xl shadow-xl w-full max-w-5xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-700 p-2">
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab('type')}
              className={`px-6 py-2 text-sm font-semibold rounded-t-md ${
                activeTab === 'type'
                  ? 'bg-[#6656F5] text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Add Device Type
            </button>
            <button
              onClick={() => setActiveTab('device')}
              className={`px-6 py-2 text-sm font-semibold rounded-t-md ${
                activeTab === 'device'
                  ? 'bg-[#6656F5] text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Add New Device
            </button>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl font-bold bg-[#1e293b] rounded-full w-8 h-8 flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <div className="">
          {activeTab === 'type' ? <AddDeviceType /> : <AddNewDevice />}
        </div>
      </div>
    </div>
  );
};

export default DeviceManager;
