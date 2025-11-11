import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { ExternalLink, Info, MoreHorizontal, X } from 'lucide-react';
import { DeviceChartData, HierarchyChartData } from '../../services/api';
import { useTheme } from '../../hooks/useTheme';
import ChartModal from '../Charts/ChartModel';
import GridLayout, { Layout } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

interface FlowRateChartsProps {
  chartData?: DeviceChartData | null;
  hierarchyChartData?: HierarchyChartData | null;
  timeRange: '1day' | '7days' | '1month';
  isEditMode?: boolean;
}

interface SingleFlowRateChartProps {
  title: string;
  unit: string;
  data: any[];
  dataKey: string;
  maxValue?: number;
  timeRange: '1day' | '7days' | '1month';
  onExpandClick?: () => void;
  onInfoClick?: () => void;
}

const formatTickByRange = (value: number, timeRange: string) => {
  const d = new Date(value);
  if (timeRange === '1day') {
    return d.toLocaleTimeString('en-GB', { hour: '2-digit', hour12: false });
  } else if (timeRange === '7days' || timeRange === '1month') {
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  }
  return d.toLocaleString();
};

const SingleFlowRateChart: React.FC<SingleFlowRateChartProps> = ({
  title,
  unit,
  data,
  dataKey,
  maxValue,
  timeRange,
  onExpandClick,
  onInfoClick,
}) => {
  const { theme } = useTheme();

  const yAxisDomain = useMemo(() => {
    if (maxValue !== undefined) return [0, Math.ceil(maxValue * 1.2)];
    return [0, 12000];
  }, [maxValue]);

  const tickCount = Math.min(
    8,
    Math.max(3, Math.ceil((data?.length || 1) / 20))
  );

  const renderChart = (height: number, isFullScreen = false) => {
    const adjustedTickCount = isFullScreen
      ? Math.min(15, Math.max(5, Math.ceil((data?.length || 1) / 10)))
      : tickCount;

    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart
          data={data}
          margin={{ top: 20, right: 20, left: 10, bottom: 20 }}
        >
          <CartesianGrid
            stroke={theme === 'dark' ? '#d5dae740' : '#E5E7EB'}
            strokeDasharray="3 3"
          />
          <XAxis
            dataKey="timestamp"
            type="number"
            scale="time"
            domain={['dataMin', 'dataMax']}
            tickFormatter={(v) => formatTickByRange(v as number, timeRange)}
            stroke={theme === 'dark' ? '#A2AED4' : '#6B7280'}
            fontSize={10}
            tickMargin={12}
            tickCount={adjustedTickCount}
          />
          <YAxis
            stroke={theme === 'dark' ? '#A2AED4' : '#6B7280'}
            fontSize={13}
            tickMargin={20}
            domain={yAxisDomain}
          />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={theme === 'dark' ? '#EC4899' : '#38BF9D'}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    );
  };

  return (
    <div
      className={`rounded-lg p-4 transition-all duration-300 ${
        theme === 'dark' ? 'bg-[#162345]' : 'bg-white border border-gray-200'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h3
            className={`text-base font-medium ${
              theme === 'dark' ? 'text-[#fff]' : 'text-[#0f0f0f]'
            }`}
          >
            {title} ({unit})
          </h3>
          <Info
            className={`text-sm cursor-pointer ${
              theme === 'dark' ? 'text-[#D0CCD8]' : 'text-[#555758]'
            }`}
            onClick={onInfoClick}
          />
        </div>

        <div
          className={`flex items-center gap-2 border px-2 py-1 rounded-md ${
            theme === 'dark'
              ? 'border-[#D0CCD8] text-gray-400 hover:text-white'
              : 'border-[#EAEAEA] text-gray-600 hover:text-gray-900'
          }`}
        >
          <ExternalLink
            size={16}
            className="cursor-pointer"
            onClick={onExpandClick}
          />
          <MoreHorizontal size={16} className="cursor-pointer" />
        </div>
      </div>

      {renderChart(200)}
    </div>
  );
};

const FlowRateCharts: React.FC<FlowRateChartsProps> = ({
  chartData,
  hierarchyChartData,
  timeRange,
  isEditMode,
}) => {
  const [modalOpen, setModalOpen] = useState<'ofr' | 'wfr' | 'gfr' | null>(
    null
  );
  const [showInfoCard, setShowInfoCard] = useState<
    'ofr' | 'wfr' | 'gfr' | null
  >(null);
  const { theme } = useTheme();

  const processData = (dataSrc: any, type: 'ofr' | 'wfr' | 'gfr') =>
    dataSrc?.map((point: any) => ({
      timestamp: new Date(point.timestamp).getTime(),
      line:
        type === 'ofr'
          ? point.ofr || point.totalOfr
          : type === 'wfr'
          ? point.wfr || point.totalWfr
          : point.gfr || point.totalGfr,
    })) || [];

  const data = {
    ofr: processData(
      chartData?.chartData || hierarchyChartData?.chartData,
      'ofr'
    ),
    wfr: processData(
      chartData?.chartData || hierarchyChartData?.chartData,
      'wfr'
    ),
    gfr: processData(
      chartData?.chartData || hierarchyChartData?.chartData,
      'gfr'
    ),
  };

  const maxValues = {
    ofrWfr: Math.max(
      ...data.ofr.map((d) => d.line),
      ...data.wfr.map((d) => d.line),
      0
    ),
    gfr: Math.max(...data.gfr.map((d) => d.line), 0),
  };

  const layout: Layout[] = [
    { i: 'ofr', x: 0, y: 0, w: 2, h: 1 },
    { i: 'wfr', x: 1, y: 0, w: 2, h: 1 },
    { i: 'gfr', x: 2, y: 0, w: 2, h: 1 },
  ];

  return (
    <>
      <GridLayout
        className="w-full"
        layout={layout}
        cols={3}
        rowHeight={265}
        width={1500}
        isDraggable={isEditMode}
        isResizable={isEditMode}
        compactType={null}
        preventCollision={!isEditMode}
      >
        <div key="ofr" data-grid={{ i: 'ofr', x: 0, y: 0, w: 1, h: 1 }}>
          <SingleFlowRateChart
            title="OFR"
            unit="l/min"
            data={data.ofr}
            dataKey="line"
            maxValue={maxValues.ofrWfr}
            timeRange={timeRange}
            onExpandClick={() => setModalOpen('ofr')}
            onInfoClick={() => setShowInfoCard('ofr')}
          />
        </div>

        <div key="wfr" data-grid={{ i: 'wfr', x: 1, y: 0, w: 1, h: 1 }}>
          <SingleFlowRateChart
            title="WFR"
            unit="l/min"
            data={data.wfr}
            dataKey="line"
            maxValue={maxValues.ofrWfr}
            timeRange={timeRange}
            onExpandClick={() => setModalOpen('wfr')}
            onInfoClick={() => setShowInfoCard('wfr')}
          />
        </div>

        <div key="gfr" data-grid={{ i: 'gfr', x: 2, y: 0, w: 1, h: 1 }}>
          <SingleFlowRateChart
            title="GFR"
            unit="l/min"
            data={data.gfr}
            dataKey="line"
            maxValue={maxValues.gfr}
            timeRange={timeRange}
            onExpandClick={() => setModalOpen('gfr')}
            onInfoClick={() => setShowInfoCard('gfr')}
          />
        </div>
      </GridLayout>
    </>
  );
};

export default FlowRateCharts;
