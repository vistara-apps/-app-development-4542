import React, { useState, useEffect } from 'react'
import { 
  Play, 
  Pause, 
  TrendingUp, 
  DollarSign, 
  Activity, 
  AlertTriangle,
  Plus,
  BarChart3,
  GitBranch,
  Clock
} from 'lucide-react'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    activeWorkflows: 12,
    totalRuns: 1847,
    monthlyCost: 124.50,
    successRate: 98.2
  })

  const [recentRuns, setRecentRuns] = useState([
    { 
      id: 1, 
      name: 'Content Generation Pipeline', 
      status: 'running', 
      cost: 2.45, 
      duration: '2m 34s',
      startTime: '2 minutes ago'
    },
    { 
      id: 2, 
      name: 'Customer Support Bot', 
      status: 'completed', 
      cost: 0.89, 
      duration: '45s',
      startTime: '5 minutes ago'
    },
    { 
      id: 3, 
      name: 'Data Processing Flow', 
      status: 'failed', 
      cost: 1.23, 
      duration: '1m 12s',
      startTime: '8 minutes ago'
    },
  ])

  const [alerts, setAlerts] = useState([
    { id: 1, type: 'warning', message: 'High API usage detected in Content Pipeline', time: '5m ago' },
    { id: 2, type: 'info', message: 'New marketplace template available', time: '1h ago' },
  ])

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'text-blue-600 bg-blue-100'
      case 'completed': return 'text-green-600 bg-green-100'
      case 'failed': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running': return <Play className="w-3 h-3" />
      case 'completed': return <Activity className="w-3 h-3" />
      case 'failed': return <AlertTriangle className="w-3 h-3" />
      default: return <Clock className="w-3 h-3" />
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-5xl font-bold text-app-text">Dashboard</h1>
          <p className="text-base leading-7 text-gray-600 mt-2">
            Monitor your AI workflows and track performance metrics
          </p>
        </div>
        <Link
          to="/builder"
          className="inline-flex items-center px-4 py-2 bg-app-primary text-white rounded-app-md hover:bg-blue-600 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Workflow
        </Link>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-app-surface p-6 rounded-app-lg shadow-app-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Workflows</p>
              <p className="text-2xl font-semibold text-app-text">{metrics.activeWorkflows}</p>
            </div>
            <GitBranch className="w-8 h-8 text-app-primary" />
          </div>
        </div>

        <div className="bg-app-surface p-6 rounded-app-lg shadow-app-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Runs</p>
              <p className="text-2xl font-semibold text-app-text">{metrics.totalRuns.toLocaleString()}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-app-accent" />
          </div>
        </div>

        <div className="bg-app-surface p-6 rounded-app-lg shadow-app-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Monthly Cost</p>
              <p className="text-2xl font-semibold text-app-text">${metrics.monthlyCost}</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-app-surface p-6 rounded-app-lg shadow-app-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-semibold text-app-text">{metrics.successRate}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-app-accent" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Workflow Runs */}
        <div className="lg:col-span-2 bg-app-surface rounded-app-lg shadow-app-card">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-app-text">Recent Workflow Runs</h2>
              <Link 
                to="/performance" 
                className="text-app-primary hover:text-blue-600 text-sm font-medium"
              >
                View all
              </Link>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentRuns.map((run) => (
                <div 
                  key={run.id} 
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 rounded-app-md space-y-2 sm:space-y-0"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`flex items-center justify-center w-6 h-6 rounded-full ${getStatusColor(run.status)}`}>
                      {getStatusIcon(run.status)}
                    </div>
                    <div>
                      <p className="font-medium text-app-text">{run.name}</p>
                      <p className="text-sm text-gray-600">{run.startTime}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>${run.cost}</span>
                    <span>{run.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alerts & Notifications */}
        <div className="bg-app-surface rounded-app-lg shadow-app-card">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-semibold text-app-text">Alerts</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3">
                  <AlertTriangle className={`w-5 h-5 mt-0.5 ${
                    alert.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm text-app-text">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard