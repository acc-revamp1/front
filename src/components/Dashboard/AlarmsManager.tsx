import React, { useState } from 'react';

// ✅ Popup message component
const PopupMessage: React.FC<{
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}> = ({ message, type, onClose }) => {
  return (
    <div
      className={`fixed top-5 right-5 z-50 px-4 py-2 rounded-md shadow-md text-white ${
        type === 'success' ? 'bg-green-500' : 'bg-red-500'
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <span>{message}</span>
        <button className="text-white font-bold" onClick={onClose}>
          ×
        </button>
      </div>
    </div>
  );
};

// ✅ Modal component
interface AddAlarmModalProps {
  onClose: () => void;
  onAdd: (alarm: Alarm) => void;
}

interface Alarm {
  id: number;
  name: string;
  property: string;
  threshold: string;
  className?: string;
}

const AddAlarmModal: React.FC<AddAlarmModalProps> = ({ onClose, onAdd }) => {
  const [alarmName, setAlarmName] = useState('');
  const [property, setProperty] = useState('');
  const [threshold, setThreshold] = useState('');

  const handleSubmit = () => {
    if (!alarmName.trim() || !property.trim() || !threshold.trim()) {
      return;
    }
    const newAlarm: Alarm = {
      id: Date.now(),
      name: alarmName,
      property,
      threshold,
    };
    onAdd(newAlarm);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-40">
      <div className="bg-[#162345] text-white p-6 rounded-lg w-[600px]">
        <h2 className="text-2xl font-semibold mb-4">Add New Alarm Type</h2>

        <label className="text-sm mb-1 block">Alarm Name</label>
        <input
          type="text"
          value={alarmName}
          onChange={(e) => setAlarmName(e.target.value)}
          placeholder="Enter alarm name..."
          className="w-full mb-3 p-2 bg-[#0f1a39] border border-[#A2AED4] rounded focus:outline-none focus:border-[#6656F5]"
        />

        <label className="text-sm mb-1 block">Property / Expression</label>
        <input
          type="text"
          value={property}
          onChange={(e) => setProperty(e.target.value)}
          placeholder="e.g. Water Cut or GFR/OFR"
          className="w-full mb-3 p-2 bg-[#0f1a39] border border-[#A2AED4] rounded focus:outline-none focus:border-[#6656F5]"
        />

        <label className="text-sm mb-1 block">Threshold</label>
        <input
          type="text"
          value={threshold}
          onChange={(e) => setThreshold(e.target.value)}
          placeholder="e.g. <5 or >50"
          className="w-full mb-6 p-2 bg-[#0f1a39] border border-[#A2AED4] rounded focus:outline-none focus:border-[#6656F5]"
        />

        <label className="text-sm mb-1 block">Severity</label>
        <select className="w-full mb-6 p-2 bg-[#0f1a39] border border-[#A2AED4] rounded focus:outline-none focus:border-[#6656F5]">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <label className="text-sm mb-1 block">Status</label>
        <select className="w-full mb-6 p-2 bg-[#0f1a39] border border-[#A2AED4] rounded focus:outline-none focus:border-[#6656F5]">
          <option>Active</option>
          <option>Resolved</option>
          <option>Acknowledged</option>
        </select>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-gray-600 hover:bg-gray-500 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-md bg-[#6656F5] hover:bg-[#7e7bff] transition"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

// ✅ Main Component
const AlarmManager: React.FC = () => {
  const [alarms, setAlarms] = useState<Alarm[]>([
    { id: 1, name: 'Low Water Cut', property: 'Water Cut', threshold: '<5' },
    { id: 2, name: 'High GOR', property: 'GFR/OFR', threshold: '<50' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [popup, setPopup] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const handleAddAlarm = (alarm: Alarm) => {
    setAlarms((prev) => [...prev, alarm]);
    setPopup({
      message: `Alarm "${alarm.name}" added successfully!`,
      type: 'success',
    });
  };

  return (
    <div className="bg-[#0f1a39] text-white p-6 rounded-2xl mb-6">
      {/* Popup Message */}
      {popup && (
        <PopupMessage
          message={popup.message}
          type={popup.type}
          onClose={() => setPopup(null)}
        />
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <select className="bg-[#162345] border border-[#A2AED4] rounded-md px-6 py-2  text-white focus:outline-none">
            <option>Device Type</option>
            <option>MPFM-001</option>
            <option>MPFM-002</option>
          </select>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#6656F5] hover:bg-[#7e7bff] px-4 py-2 rounded-md"
        >
          <span className="text-xl font-bold">+</span> Add new alarm type
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-y-2">
          <thead>
            <tr className="text-left bg-[#131b45]">
              <th className="py-2 px-4 rounded-l-md">Alarm Name</th>
              <th className="py-2 px-4">Property / Expression</th>
              <th className="py-2 px-4 rounded-r-md">Threshold</th>
            </tr>
          </thead>
          <tbody>
            {alarms.map((alarm) => (
              <tr
                key={alarm.id}
                className="bg-[#162345] hover:bg-[#1c2d5c] transition"
              >
                <td className="py-2 px-4">{alarm.name}</td>
                <td className="py-2 px-4">{alarm.property}</td>
                <td className="py-2 px-4">{alarm.threshold}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <AddAlarmModal
          onClose={() => setShowModal(false)}
          onAdd={handleAddAlarm}
        />
      )}
    </div>
  );
};

export default AlarmManager;
