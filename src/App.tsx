import { useState } from 'react'
import { Check, X, Palette, Code, Smartphone, Zap } from 'lucide-react'

interface ChecklistItem {
  id: string
  label: string
  status: 'pass' | 'fail'
  description: string
}

function App() {
  const [isResponsive, setIsResponsive] = useState<boolean>(true)
  
  const checklist: ChecklistItem[] = [
    {
      id: 'tailwind',
      label: 'Tailwind CSS',
      status: 'pass',
      description: 'Utility classes, responsive design, colors'
    },
    {
      id: 'typescript',
      label: 'TypeScript',
      status: 'pass',
      description: 'Type safety, interfaces, strict mode'
    },
    {
      id: 'react',
      label: 'React 18',
      status: 'pass',
      description: 'Components, hooks, state management'
    },
    {
      id: 'lucide',
      label: 'Lucide React',
      status: 'pass',
      description: 'Icon library integration'
    },
    {
      id: 'vite',
      label: 'Vite',
      status: 'pass',
      description: 'Fast development server, hot reload'
    },
    {
      id: 'responsive',
      label: 'Responsive Design',
      status: 'pass',
      description: 'Mobile-first, breakpoints, grid system'
    }
  ]

  const toggleResponsive = () => {
    setIsResponsive(!isResponsive)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Setup Verification
          </h1>
          <p className="text-lg text-gray-600">
            Checking all technologies are working correctly
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-2">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
              <Check className="h-6 w-6 text-green-500 mr-2" />
              Technology Checklist
            </h2>
            <div className="space-y-3">
              {checklist.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start p-3 bg-gray-50 rounded-lg border border-gray-100"
                >
                  <div className="flex-shrink-0 mr-3">
                    {item.status === 'pass' ? (
                      <Check className="h-5 w-5 text-green-500" />
                    ) : (
                      <X className="h-5 w-5 text-red-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.label}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
              <Palette className="h-6 w-6 text-blue-500 mr-2" />
              Visual Tests
            </h2>
            
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white">
                <p className="font-semibold">Tailwind Gradients ✓</p>
              </div>
              
              <div className="grid grid-cols-4 gap-2">
                <div className="h-12 bg-red-500 rounded"></div>
                <div className="h-12 bg-green-500 rounded"></div>
                <div className="h-12 bg-blue-500 rounded"></div>
                <div className="h-12 bg-yellow-500 rounded"></div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  Utility Classes
                </span>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  Component Styling
                </span>
              </div>

              <button
                onClick={toggleResponsive}
                className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors duration-200 ${
                  isResponsive
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-red-500 hover:bg-red-600 text-white'
                }`}
              >
                <Smartphone className="h-4 w-4 inline mr-2" />
                Interactive State: {isResponsive ? 'Responsive' : 'Fixed'}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 md:col-span-2">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
              <Code className="h-6 w-6 text-green-500 mr-2" />
              Feature Demonstrations
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <Zap className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-800">TypeScript</h3>
                <p className="text-sm text-gray-600">Type-safe development</p>
              </div>
              
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <Palette className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-800">Tailwind CSS</h3>
                <p className="text-sm text-gray-600">Utility-first styling</p>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <Check className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-800">Lucide Icons</h3>
                <p className="text-sm text-gray-600">Beautiful icons</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            All systems operational • Ready for development
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
