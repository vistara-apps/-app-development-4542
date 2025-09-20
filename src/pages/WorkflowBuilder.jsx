import React, { useState, useRef } from 'react'
import { 
  Plus, 
  Save, 
  Play, 
  Settings, 
  Trash2, 
  GitBranch,
  MessageSquare,
  Database,
  Zap,
  FileText,
  Bot
} from 'lucide-react'

const WorkflowBuilder = () => {
  const [workflow, setWorkflow] = useState({
    name: 'New Workflow',
    description: 'AI workflow description',
    nodes: [
      { 
        id: 'start', 
        type: 'start', 
        position: { x: 100, y: 100 }, 
        title: 'Start',
        data: {} 
      }
    ],
    connections: []
  })

  const [selectedNode, setSelectedNode] = useState(null)
  const [draggedNodeType, setDraggedNodeType] = useState(null)
  const canvasRef = useRef(null)

  const nodeTypes = [
    { 
      type: 'llm', 
      title: 'LLM Call', 
      icon: MessageSquare, 
      color: 'bg-blue-500',
      description: 'Call OpenAI, Claude, or other LLMs'
    },
    { 
      type: 'data', 
      title: 'Data Processing', 
      icon: Database, 
      color: 'bg-green-500',
      description: 'Transform and process data'
    },
    { 
      type: 'trigger', 
      title: 'Trigger', 
      icon: Zap, 
      color: 'bg-yellow-500',
      description: 'Webhook or scheduled trigger'
    },
    { 
      type: 'output', 
      title: 'Output', 
      icon: FileText, 
      color: 'bg-purple-500',
      description: 'Save or send results'
    },
    { 
      type: 'bot', 
      title: 'AI Agent', 
      icon: Bot, 
      color: 'bg-app-accent',
      description: 'Autonomous AI agent'
    }
  ]

  const handleDragStart = (e, nodeType) => {
    setDraggedNodeType(nodeType)
    e.dataTransfer.effectAllowed = 'copy'
  }

  const handleDrop = (e) => {
    e.preventDefault()
    if (!draggedNodeType || !canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newNode = {
      id: `node-${Date.now()}`,
      type: draggedNodeType.type,
      position: { x, y },
      title: draggedNodeType.title,
      data: {}
    }

    setWorkflow(prev => ({
      ...prev,
      nodes: [...prev.nodes, newNode]
    }))

    setDraggedNodeType(null)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const deleteNode = (nodeId) => {
    if (nodeId === 'start') return // Don't delete start node
    
    setWorkflow(prev => ({
      ...prev,
      nodes: prev.nodes.filter(node => node.id !== nodeId),
      connections: prev.connections.filter(
        conn => conn.from !== nodeId && conn.to !== nodeId
      )
    }))
    setSelectedNode(null)
  }

  const NodeComponent = ({ node }) => {
    const nodeType = nodeTypes.find(type => type.type === node.type)
    const Icon = nodeType?.icon || GitBranch
    const isSelected = selectedNode?.id === node.id

    return (
      <div
        className={`absolute workflow-node bg-app-surface border-2 rounded-app-md p-3 cursor-pointer min-w-[120px] ${
          isSelected ? 'border-app-primary shadow-lg' : 'border-gray-200'
        }`}
        style={{ left: node.position.x, top: node.position.y }}
        onClick={() => setSelectedNode(node)}
      >
        <div className="flex items-center space-x-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            nodeType?.color || 'bg-gray-500'
          }`}>
            <Icon className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="font-medium text-sm text-app-text">{node.title}</div>
            {node.type !== 'start' && (
              <div className="text-xs text-gray-500">{nodeType?.description}</div>
            )}
          </div>
        </div>
      </div>
    )
  }

  const saveWorkflow = () => {
    console.log('Saving workflow:', workflow)
    alert('Workflow saved successfully!')
  }

  const runWorkflow = () => {
    console.log('Running workflow:', workflow)
    alert('Workflow started! Check the Performance tab to monitor progress.')
  }

  return (
    <div className="h-screen flex animate-fade-in">
      {/* Node Palette */}
      <div className="w-64 bg-app-surface border-r border-gray-200 p-4 overflow-y-auto">
        <h2 className="text-lg font-semibold text-app-text mb-4">Components</h2>
        <div className="space-y-2">
          {nodeTypes.map((nodeType) => {
            const Icon = nodeType.icon
            return (
              <div
                key={nodeType.type}
                draggable
                onDragStart={(e) => handleDragStart(e, nodeType)}
                className="flex items-center space-x-3 p-3 bg-gray-50 rounded-app-md cursor-grab hover:bg-gray-100 transition-colors"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${nodeType.color}`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-medium text-sm text-app-text">{nodeType.title}</div>
                  <div className="text-xs text-gray-500">{nodeType.description}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Main Canvas */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="bg-app-surface border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <input
                type="text"
                value={workflow.name}
                onChange={(e) => setWorkflow(prev => ({ ...prev, name: e.target.value }))}
                className="text-xl font-semibold bg-transparent border-none outline-none text-app-text"
              />
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={saveWorkflow}
                className="flex items-center space-x-2 px-3 py-2 bg-gray-100 text-app-text rounded-app-md hover:bg-gray-200 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
              <button
                onClick={runWorkflow}
                className="flex items-center space-x-2 px-3 py-2 bg-app-primary text-white rounded-app-md hover:bg-blue-600 transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>Run</span>
              </button>
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 relative bg-gray-50 overflow-hidden">
          <div
            ref={canvasRef}
            className="w-full h-full relative"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            {/* Grid background */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
                `,
                backgroundSize: '20px 20px'
              }}
            />

            {/* Render nodes */}
            {workflow.nodes.map((node) => (
              <NodeComponent key={node.id} node={node} />
            ))}

            {/* Drop zone indicator */}
            {draggedNodeType && (
              <div className="absolute inset-0 bg-blue-100 bg-opacity-50 border-2 border-dashed border-app-primary flex items-center justify-center">
                <div className="text-app-primary font-medium">
                  Drop to add {draggedNodeType.title} node
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Properties Panel */}
      <div className="w-80 bg-app-surface border-l border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-app-text">Properties</h2>
          {selectedNode && selectedNode.type !== 'start' && (
            <button
              onClick={() => deleteNode(selectedNode.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded-app-md"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {selectedNode ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-app-text mb-2">
                Node Name
              </label>
              <input
                type="text"
                value={selectedNode.title}
                onChange={(e) => {
                  const updatedNode = { ...selectedNode, title: e.target.value }
                  setSelectedNode(updatedNode)
                  setWorkflow(prev => ({
                    ...prev,
                    nodes: prev.nodes.map(node => 
                      node.id === selectedNode.id ? updatedNode : node
                    )
                  }))
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-app-md focus:outline-none focus:ring-2 focus:ring-app-primary"
              />
            </div>

            {selectedNode.type === 'llm' && (
              <div>
                <label className="block text-sm font-medium text-app-text mb-2">
                  Model
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-app-md focus:outline-none focus:ring-2 focus:ring-app-primary">
                  <option>GPT-4</option>
                  <option>GPT-3.5 Turbo</option>
                  <option>Claude 3</option>
                  <option>Claude 2</option>
                </select>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-app-text mb-2">
                Description
              </label>
              <textarea
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-app-md focus:outline-none focus:ring-2 focus:ring-app-primary"
                placeholder="Describe what this node does..."
              />
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500 mt-8">
            <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Select a node to edit its properties</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default WorkflowBuilder