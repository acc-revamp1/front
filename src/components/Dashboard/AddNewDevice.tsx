import React, { useState, useEffect } from 'react';

interface DeviceTypeOption {
  id: number;
  name: string;
}

interface DeviceHierarchyOption {
  id: number;
  name: string;
}

const AddNewDevice: React.FC = () => {
  const [deviceSerial, setDeviceSerial] = useState('');
  const [deviceType, setDeviceType] = useState('');
  const [deviceHierarchy, setDeviceHierarchy] = useState('');
  const [popupMessage, setPopupMessage] = useState<string | null>(null);
  const [popupType, setPopupType] = useState<'success' | 'error'>('success');

  const deviceTypes: DeviceTypeOption[] = [
    { id: 1, name: 'MPFM-00234' },
    { id: 2, name: 'MPFM-00311' },
    { id: 3, name: 'MPFM-00458' },
  ];

  const deviceHierarchies: DeviceHierarchyOption[] = [
    { id: 1, name: 'Saudi Arabia' },
    { id: 2, name: 'Kuwait' },
    { id: 3, name: 'Qatar' },
  ];

  const handleAddDevice = () => {
    if (!deviceSerial || !deviceType || !deviceHierarchy) {
      setPopupType('error');
      setPopupMessage('⚠️ Please fill in all fields before adding a device.');
      return;
    }

    const newDevice = {
      serial: deviceSerial,
      type: deviceType,
      hierarchy: deviceHierarchy,
    };

    console.log('New Device Added:', newDevice);

    setPopupType('success');
    setPopupMessage(` Device "${deviceSerial}" added successfully!`);

    // Reset fields
    setDeviceSerial('');
    setDeviceType('');
    setDeviceHierarchy('');
  };

  // Auto-close popup after 3 seconds
  useEffect(() => {
    if (popupMessage) {
      const timer = setTimeout(() => setPopupMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [popupMessage]);

  return (
    <div className="text-white flex justify-center relative">
      <div className="w-full p-6 ">
        <h2 className="text-xl font-semibold mb-4 border-b border-gray-600 pb-2">
          Add New Device
        </h2>

        {/* Device Serial */}
        <div className="mb-4">
          <label className="block text-sm mb-2 text-gray-300">
            Device serial
          </label>
          <input
            type="text"
            placeholder="Enter device serial..."
            value={deviceSerial}
            onChange={(e) => setDeviceSerial(e.target.value)}
            className="w-full bg-[#162345] text-white p-2 rounded-md border border-[#A2AED4] text-sm focus:outline-none focus:border-[#6656F5]"
          />
        </div>

        {/* Device Type */}
        <div className="mb-4">
          <label className="block text-sm mb-2 text-gray-300">
            Device type
          </label>
          <select
            value={deviceType}
            onChange={(e) => setDeviceType(e.target.value)}
            className="w-full bg-[#162345] text-white p-2 rounded-md border border-[#A2AED4] text-sm focus:outline-none focus:border-[#6656F5]"
          >
            <option value="">Select device type</option>
            {deviceTypes.map((type) => (
              <option key={type.id} value={type.name}>
                {type.name}
              </option>
            ))}
          </select>
        </div>

        {/* Device Hierarchy */}
        <div className="mb-6">
          <label className="block text-sm mb-2 text-gray-300">
            Device hierarchy
          </label>
          <select
            value={deviceHierarchy}
            onChange={(e) => setDeviceHierarchy(e.target.value)}
            className="w-full bg-[#162345] text-white p-2 rounded-md border border-[#A2AED4] text-sm focus:outline-none focus:border-[#6656F5]"
          >
            <option value="">Select device hierarchy</option>
            {deviceHierarchies.map((hier) => (
              <option key={hier.id} value={hier.name}>
                {hier.name}
              </option>
            ))}
          </select>
        </div>

        {/* Button */}
        <div className="flex justify-end">
          <button
            onClick={handleAddDevice}
            className="bg-[#6656F5] hover:bg-[#7e7bff] text-white px-5 py-2 rounded-md transition"
          >
            Add new device
          </button>
        </div>
      </div>

      {/* Popup Message */}
      {popupMessage && (
        <div
          className={`absolute top-4 right-4 px-4 py-2 rounded-lg text-sm font-medium shadow-md transition-opacity duration-300 ${
            popupType === 'success'
              ? 'bg-green-500/90 text-white'
              : 'bg-red-500/90 text-white'
          }`}
        >
          {popupMessage}
        </div>
      )}
    </div>
  );
};

export default AddNewDevice;
