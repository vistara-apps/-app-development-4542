import React, { useState, useEffect } from 'react'
import { 
  Activity, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Play,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react'

const Performance = () => {
  const [timeRange, setTimeRange] = useState('24h')
  const [isRefreshing, setIsRefreshing] = useState(false)
  
  const [workflowRuns] = useState([
    {
      id: 'run-001',
      workflowName: 'Content Generation Pipeline',
      status: 'completed',
      startTime: '2024-01-15 14:30:22',
      duration: '2m 34s',
      cost: 2.45,
      apiCalls: 8,
      tokensUsed: 1247,
      successSteps: 5,
      totalSteps: 5
    },
    {
      id: 'run-002',
      workflowName: 'Customer Support Bot',
      status: 'running',
      startTime: '2024-01-15 14:35:10',
      duration: '45s',
      cost: 0.89,
      apiCalls: 3,
      tokensUsed: 456,
      successSteps: 2,
      totalSteps: 4
    },
    {
      id: 'run-003',
      workflowName: 'Data Processing Flow',
      status: 'failed',
      startTime: '2024-01-15 14:28:15',
      duration: '1m 12s',
      cost: 1.23,
      apiCalls: 5,
      tokensUsed: 789,
      successSteps: 2,
      totalSteps: 6
    },
    {
      id: 'run-004',
      workflowName: 'Email Automation',
      status: 'completed',
      startTime: '2024-01-15 14:25:08',
      duration: '1m 56s',
      cost: 1.67,
      apiCalls: 6,
      tokensUsed: 934,
      successSteps: 4,
      totalSteps: 4
    },
  ])

  const [metrics] = useState({
    totalRuns: 1847,
    successRate: 98.2,
    avgDuration: '1m 45s',
    totalCost: 124.50,
    costPerRun: 0.067,
    apiCalls: 15420
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'running':
        return <Play className="w-5 h-5 text-blue-500" />
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusBadge = (status) => {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
    switch (status) {
      case 'completed':
        return `${baseClasses} bg-green-100 text-green-800`
      case 'running':
        return `${baseClasses} bg-blue-100 text-blue-800`
      case 'failed':
        return `${baseClasses} bg-red-100 text-red-800`
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`
    }
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false)
    }, 1000)
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-5xl font-bold text-app-text">Performance</h1>
          <p className="text-base leading-7 text-gray-600 mt-2">
            Monitor workflow execution and track resource usage
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-app-md focus:outline-none focus:ring-2 focus:ring-app-primary"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>

          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-2 text-app-text hover:text-app-primary rounded-app-md hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>

          <button className="flex items-center space-x-2 px-3 py-2 bg-app-primary text-white rounded-app-md hover:bg-blue-600 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Metrics Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="bg-app-surface p-4 rounded-app-lg shadow-app-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">Total Runs</p>
              <p className="text-lg font-semibold text-app-text">{metrics.totalRuns.toLocaleString()}</p>
            </div>
            <Activity className="w-6 h-6 text-app-primary" />
          </div>
        </div>

        <div className="bg-app-surface p-4 rounded-app-lg shadow-app-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">Success Rate</p>
              <p className="text-lg font-semibold text-app-text">{metrics.successRate}%</p>
            </div>
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
        </div>

        <div className="bg-app-surface p-4 rounded-app-lg shadow-app-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">Avg Duration</p>
              <p className="text-lg font-semibold text-app-text">{metrics.avgDuration}</p>
            </div>
            <Clock className="w-6 h-6 text-blue-500" />
          </div>
        </div>

        <div className="bg-app-surface p-4 rounded-app-lg shadow-app-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">Total Cost</p>
              <p className="text-lg font-semibold text-app-text">${metrics.totalCost}</p>
            </div>
            <DollarSign className="w-6 h-6 text-green-500" />
          </div>
        </div>

        <div className="bg-app-surface p-4 rounded-app-lg shadow-app-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">Cost/Run</p>
              <p className="text-lg font-semibold text-app-text">${metrics.costPerRun}</p>
            </div>
            <DollarSign className="w-6 h-6 text-yellow-500" />
          </div>
        </div>

        <div className="bg-app-surface p-4 rounded-app-lg shadow-app-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">API Calls</p>
              <p className="text-lg font-semibold text-app-text">{metrics.apiCalls.toLocaleString()}</p>
            </div>
            <Activity className="w-6 h-6 text-app-accent" />
          </div>
        </div>
      </div>

      {/* Real-time Cost Tracking Chart */}
      <div className="bg-app-surface rounded-app-lg shadow-app-card p-6">
        <h2 className="text-2xl font-semibold text-app-text mb-4">Real-time Cost Tracking</h2>
        <div className="h-64 bg-gray-50 rounded-app-md flex items-center justify-center">
          <div className="text-center text-gray-500">
            <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>Cost tracking chart would be rendered here</p>
            <p className="text-sm">Integration with charting library needed</p>
          </div>
        </div>
      </div>

      {/* Workflow Runs Table */}
      <div className="bg-app-surface rounded-app-lg shadow-app-card">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <h2 className="text-2xl font-semibold text-app-text">Recent Workflow Runs</h2>
            <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-app-md hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Workflow
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cost
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Progress
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tokens
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {workflowRuns.map((run) => (
                <tr key={run.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(run.status)}
                      <span className={getStatusBadge(run.status)}>
                        {run.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-app-text">{run.workflowName}</div>
                      <div className="text-sm text-gray-500">{run.startTime}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-app-text">
                    {run.duration}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-app-text">
                    ${run.cost}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-app-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(run.successSteps / run.totalSteps) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-500 min-w-0">
                        {run.successSteps}/{run.totalSteps}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-app-text">
                    {run.tokensUsed.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Performance