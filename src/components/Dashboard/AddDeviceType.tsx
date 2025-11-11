import React, { useState, useEffect } from 'react';

interface Property {
  id: number;
  propertyName: string;
  displayName: string;
  dataType: string;
  selected: boolean;
}

const AddDeviceType: React.FC = () => {
  const [deviceTypeName, setDeviceTypeName] = useState('');
  const [properties, setProperties] = useState<Property[]>([
    {
      id: 1,
      propertyName: 'Water Cut (%)',
      displayName: 'Gas Volume Fraction',
      dataType: 'Number',
      selected: true,
    },
    {
      id: 2,
      propertyName: 'GVF (%)',
      displayName: 'Gas Volume Fraction',
      dataType: 'Number',
      selected: false,
    },
    {
      id: 3,
      propertyName: 'WFR (bpd)',
      displayName: 'Gas Volume Fraction',
      dataType: 'Number',
      selected: false,
    },
    {
      id: 4,
      propertyName: 'OFR (bpd)',
      displayName: 'Gas Volume Fraction',
      dataType: 'Number',
      selected: false,
    },
    {
      id: 5,
      propertyName: 'GFR',
      displayName: 'Gas Volume Fraction',
      dataType: 'Number',
      selected: false,
    },
  ]);

  const [popupMessage, setPopupMessage] = useState<string | null>(null);
  const [popupType, setPopupType] = useState<'success' | 'error'>('success');

  const handleCheckboxChange = (id: number) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, selected: !p.selected } : p))
    );
  };

  const handleAddPropertyFromInput = () => {
    if (!deviceTypeName.trim()) {
      setPopupType('error');
      setPopupMessage('⚠️ Please enter a property name before adding.');
      return;
    }

    const newProperty: Property = {
      id: properties.length + 1,
      propertyName: deviceTypeName,
      displayName: deviceTypeName,
      dataType: 'Number',
      selected: true,
    };

    setProperties((prev) => [...prev, newProperty]);
    setPopupType('success');
    setPopupMessage(`Property "${deviceTypeName}" added successfully!`);
    setDeviceTypeName('');
  };

  const handleAddDeviceType = () => {
    if (!deviceTypeName.trim()) {
      setPopupType('error');
      setPopupMessage('⚠️ Please enter the device type name.');
      return;
    }

    const selectedProps = properties.filter((p) => p.selected);

    if (selectedProps.length === 0) {
      setPopupType('error');
      setPopupMessage('⚠️ Please select at least one property.');
      return;
    }

    console.log({
      deviceTypeName,
      selectedProperties: selectedProps,
    });

    setPopupType('success');
    setPopupMessage(
      `Device Type "${deviceTypeName}" added with ${selectedProps.length} properties.`
    );

    setDeviceTypeName('');
  };

  // Auto-hide popup after 3s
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
          Add Device Type
        </h2>

        {/* Input + Add Button */}
        <div className="mb-6 flex justify-between items-end gap-4">
          <div className="flex-1">
            <label className="block text-xs mb-2 text-gray-300">
              Device type name
            </label>
            <input
              type="text"
              placeholder="Enter device type..."
              value={deviceTypeName}
              onChange={(e) => setDeviceTypeName(e.target.value)}
              className="w-full bg-[#162345] text-white p-2 rounded-md border border-[#A2AED4] text-sm focus:outline-none focus:border-[#6656F5]"
            />
          </div>
          <button
            className="bg-[#6656F5] hover:bg-[#7e7bff] text-white py-2 px-5 rounded-md transition"
            onClick={handleAddPropertyFromInput}
          >
            Add
          </button>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-3 bg-[#120f30] text-white text-sm font-semibold rounded-t-md mb-1">
          <div className="p-2">Property Name</div>
          <div className="p-2">Display Name</div>
          <div className="p-2">Data Types</div>
        </div>

        {/* Table Rows */}
        {properties.map((prop) => (
          <div
            key={prop.id}
            className="grid grid-cols-3 border-t border-gray-700 items-center text-sm bg-[#162345] hover:bg-[#1a2550] transition"
          >
            <div className="flex items-center gap-2 p-2">
              <input
                type="checkbox"
                checked={prop.selected}
                onChange={() => handleCheckboxChange(prop.id)}
                className="accent-[#6656F5] w-4 h-4"
              />
              <span>{prop.propertyName}</span>
            </div>
            <div className="p-2">{prop.displayName}</div>
            <div className="p-2">
              <select
                className="bg-[#172750] border border-[#A2AED4] rounded-sm px-2 py-1 text-white w-full focus:outline-none focus:border-[#6656F5]"
                value={prop.dataType}
                onChange={(e) =>
                  setProperties((prev) =>
                    prev.map((p) =>
                      p.id === prop.id ? { ...p, dataType: e.target.value } : p
                    )
                  )
                }
              >
                <option>Number</option>
                <option>String</option>
                <option>Boolean</option>
              </select>
            </div>
          </div>
        ))}

        {/* Add Device Type Button */}
        <div className="flex justify-end mt-6">
          <button
            onClick={handleAddDeviceType}
            className="bg-[#6656F5] hover:bg-[#7e7bff] text-white py-2 px-5 rounded-md transition"
          >
            Add device type
          </button>
        </div>
      </div>

      {/* Popup */}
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

export default AddDeviceType;
