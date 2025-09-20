import React, { useState } from 'react'
import { 
  Search, 
  Filter, 
  Star, 
  Download, 
  Heart, 
  MessageSquare,
  Tag,
  Zap,
  Bot,
  FileText,
  TrendingUp,
  Users,
  Clock
} from 'lucide-react'

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')

  const categories = [
    { id: 'all', name: 'All Categories', count: 48 },
    { id: 'content', name: 'Content Generation', count: 12 },
    { id: 'automation', name: 'Automation', count: 8 },
    { id: 'analysis', name: 'Data Analysis', count: 10 },
    { id: 'support', name: 'Customer Support', count: 7 },
    { id: 'marketing', name: 'Marketing', count: 11 }
  ]

  const [marketplaceItems] = useState([
    {
      id: 1,
      name: 'Blog Post Generator',
      description: 'Generate high-quality blog posts from topic keywords using advanced AI models',
      type: 'template',
      category: 'content',
      creator: 'AI Content Labs',
      rating: 4.8,
      downloads: 1247,
      price: 'Free',
      tags: ['Content', 'SEO', 'Blog'],
      icon: FileText,
      featured: true,
      lastUpdated: '2 days ago'
    },
    {
      id: 2,
      name: 'Customer Support Chatbot',
      description: 'Intelligent chatbot for handling customer inquiries with context awareness',
      type: 'template',
      category: 'support',
      creator: 'Support AI Inc',
      rating: 4.9,
      downloads: 892,
      price: '$29',
      tags: ['Chatbot', 'Support', 'AI'],
      icon: Bot,
      featured: true,
      lastUpdated: '1 week ago'
    },
    {
      id: 3,
      name: 'Email Marketing Automation',
      description: 'Automate personalized email campaigns based on user behavior and preferences',
      type: 'template',
      category: 'marketing',
      creator: 'Marketing Masters',
      rating: 4.6,
      downloads: 634,
      price: '$19',
      tags: ['Email', 'Marketing', 'Automation'],
      icon: Zap,
      featured: false,
      lastUpdated: '3 days ago'
    },
    {
      id: 4,
      name: 'Data Analytics Pipeline',
      description: 'Process and analyze large datasets with automated insights generation',
      type: 'template',
      category: 'analysis',
      creator: 'Data Insights Co',
      rating: 4.7,
      downloads: 456,
      price: '$49',
      tags: ['Analytics', 'Data', 'Insights'],
      icon: TrendingUp,
      featured: false,
      lastUpdated: '5 days ago'
    },
    {
      id: 5,
      name: 'Social Media Content Creator',
      description: 'Generate engaging social media posts optimized for different platforms',
      type: 'template',
      category: 'content',
      creator: 'Social AI Studio',
      rating: 4.5,
      downloads: 789,
      price: 'Free',
      tags: ['Social Media', 'Content', 'Marketing'],
      icon: MessageSquare,
      featured: false,
      lastUpdated: '1 day ago'
    },
    {
      id: 6,
      name: 'Lead Qualification Bot',
      description: 'Automatically qualify and score leads based on interaction patterns',
      type: 'template',
      category: 'automation',
      creator: 'Sales Automation Pro',
      rating: 4.8,
      downloads: 523,
      price: '$39',
      tags: ['Sales', 'Automation', 'CRM'],
      icon: Users,
      featured: true,
      lastUpdated: '4 days ago'
    }
  ])

  const filteredItems = marketplaceItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const MarketplaceCard = ({ item }) => {
    const Icon = item.icon

    return (
      <div className="bg-app-surface rounded-app-lg shadow-app-card overflow-hidden hover:shadow-lg transition-shadow">
        {item.featured && (
          <div className="bg-gradient-to-r from-app-primary to-app-accent px-3 py-1">
            <span className="text-white text-xs font-medium">Featured</span>
          </div>
        )}
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-app-primary rounded-app-md flex items-center justify-center">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-app-text">{item.name}</h3>
                <p className="text-sm text-gray-600">by {item.creator}</p>
              </div>
            </div>
            <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>

          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
            {item.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-app-sm"
              >
                <Tag className="w-3 h-3 mr-1" />
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span>{item.rating}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Download className="w-4 h-4" />
                <span>{item.downloads}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{item.lastUpdated}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-app-text">
              {item.price}
            </span>
            <button className="px-4 py-2 bg-app-primary text-white rounded-app-md hover:bg-blue-600 transition-colors flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Use Template</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-5xl font-bold text-app-text">Marketplace</h1>
          <p className="text-base leading-7 text-gray-600 mt-2">
            Discover and share AI workflow templates and components
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full sm:w-80 border border-gray-300 rounded-app-md focus:outline-none focus:ring-2 focus:ring-app-primary"
            />
          </div>
          <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-app-md hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-app-surface rounded-app-lg shadow-app-card p-6">
            <h2 className="text-lg font-semibold text-app-text mb-4">Categories</h2>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full text-left px-3 py-2 rounded-app-md transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-app-primary text-white'
                      : 'text-app-text hover:bg-gray-100'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span>{category.name}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      selectedCategory === category.id
                        ? 'bg-white bg-opacity-20 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {category.count}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              {filteredItems.length} templates found
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select className="px-3 py-1 border border-gray-300 rounded-app-md text-sm focus:outline-none focus:ring-2 focus:ring-app-primary">
                <option>Most Popular</option>
                <option>Newest</option>
                <option>Highest Rated</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredItems.map((item) => (
                <MarketplaceCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Marketplace