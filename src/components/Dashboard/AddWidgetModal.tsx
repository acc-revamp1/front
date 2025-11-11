// src/components/dashboard/AddWidgetModal.tsx
import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface AddWidgetModalProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light' | string;
}

const dummyData = [
  { time: '14:25:38', s1: 4000, s2: 2400, s3: 2400 },
  { time: '14:29:38', s1: 3000, s2: 1398, s3: 2210 },
  { time: '14:35:32', s1: 2000, s2: 9800, s3: 2290 },
  { time: '14:39:12', s1: 2780, s2: 3908, s3: 2000 },
  { time: '14:53:54', s1: 1890, s2: 4800, s3: 2181 },
  { time: '14:55:44', s1: 2390, s2: 3800, s3: 2500 },
];

const COLORS = ['#7B61FF', '#4FC3F7', '#EC4899', '#10B981', '#F59E0B'];

const AddWidgetModal: React.FC<AddWidgetModalProps> = ({
  open,
  onClose,
  theme,
}) => {
  if (!open) return null;

  const [chartType, setChartType] = useState<
    'line' | 'scatter' | 'area' | 'bar' | 'pie'
  >('line');
  const [showGrid, setShowGrid] = useState(true);
  const [showDots, setShowDots] = useState(true);

  const bg =
    theme === 'dark' ? 'bg-[#0b1326] text-white' : 'bg-white text-gray-900';
  const border = theme === 'dark' ? 'border-white/10' : 'border-gray-300';

  // Chart preview
  const renderPreview = () => {
    switch (chartType) {
      case 'scatter':
        return (
          <ScatterChart data={dummyData}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Scatter name="Series 1" data={dummyData} fill={COLORS[0]} />
            <Scatter name="Series 2" data={dummyData} fill={COLORS[1]} />
            <Scatter name="Series 3" data={dummyData} fill={COLORS[2]} />
          </ScatterChart>
        );
      case 'area':
        return (
          <AreaChart data={dummyData}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area
              type="monotone"
              dataKey="s1"
              stackId="1"
              stroke={COLORS[0]}
              fill={COLORS[0]}
              fillOpacity={0.5}
            />
            <Area
              type="monotone"
              dataKey="s2"
              stackId="1"
              stroke={COLORS[1]}
              fill={COLORS[1]}
              fillOpacity={0.5}
            />
            <Area
              type="monotone"
              dataKey="s3"
              stackId="1"
              stroke={COLORS[2]}
              fill={COLORS[2]}
              fillOpacity={0.5}
            />
          </AreaChart>
        );
      case 'bar':
        return (
          <BarChart data={dummyData}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="s1" fill={COLORS[0]} />
            <Bar dataKey="s2" fill={COLORS[1]} />
            <Bar dataKey="s3" fill={COLORS[2]} />
          </BarChart>
        );
      case 'pie':
        return (
          <PieChart>
            <Tooltip />
            <Pie data={dummyData} dataKey="s1" nameKey="time" outerRadius={100}>
              {dummyData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        );
      default:
        return (
          <LineChart data={dummyData}>
            {showGrid && <CartesianGrid strokeDasharray="3 3" />}
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="s1"
              stroke={COLORS[0]}
              dot={showDots}
            />
            <Line
              type="monotone"
              dataKey="s2"
              stroke={COLORS[1]}
              dot={showDots}
            />
            <Line
              type="monotone"
              dataKey="s3"
              stroke={COLORS[2]}
              dot={showDots}
            />
          </LineChart>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div
        className={`w-[90%] max-w-5xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl border ${border} ${bg} p-6 relative`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">Charts</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 text-sm font-medium border-b border-gray-700/30 pb-2">
          {['line', 'scatter', 'area', 'bar', 'pie'].map((type) => (
            <button
              key={type}
              onClick={() => setChartType(type as any)}
              className={`px-3 py-1 rounded-md transition ${
                chartType === type
                  ? theme === 'dark'
                    ? 'bg-[#162345] text-white'
                    : 'bg-blue-100 text-blue-700'
                  : 'text-gray-400 hover:text-white/90'
              }`}
            >
              {type === 'pie'
                ? 'Pie/Doughnut'
                : type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* Config Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-6 text-sm">
          <div>
            <label className="block mb-2 opacity-80">Device</label>
            <input
              className={`w-full px-3 py-2 rounded-md border ${border} bg-transparent`}
              placeholder="Name of device"
            />
          </div>
          <div>
            <label className="block mb-2 opacity-80">No of series</label>
            <select
              className={`w-full px-3 py-2 rounded-md border ${border} bg-transparent`}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block mb-2 opacity-80">Names of property</label>
            <div className="grid grid-cols-3 gap-2">
              <input
                className={`px-2 py-2 rounded-md border ${border} bg-transparent`}
                placeholder="Series 1"
              />
              <input
                className={`px-2 py-2 rounded-md border ${border} bg-transparent`}
                placeholder="Series 2"
              />
              <input
                className={`px-2 py-2 rounded-md border ${border} bg-transparent`}
                placeholder="Series 3"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-6 mb-6 text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={!showGrid}
              onChange={() => setShowGrid((prev) => !prev)}
            />
            Hide grid
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={!showDots}
              onChange={() => setShowDots((prev) => !prev)}
            />
            Hide dots
          </label>
        </div>

        {/* Chart Preview */}
        <div
          className="rounded-lg border p-4 overflow-hidden"
          style={{ height: 300 }}
        >
          <h3 className="text-sm mb-2 font-medium opacity-80">Preview</h3>
          <ResponsiveContainer width="100%" height="100%">
            {renderPreview()}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;
