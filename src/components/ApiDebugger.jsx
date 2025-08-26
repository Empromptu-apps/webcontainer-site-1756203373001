import React, { useState } from 'react';

const ApiDebugger = ({ apiCalls, onDeleteObjects, createdObjects }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedCall, setSelectedCall] = useState(null);

  const formatJson = (obj) => {
    try {
      return JSON.stringify(obj, null, 2);
    } catch {
      return String(obj);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-40">
      {/* Toggle Button */}
      <div className="flex space-x-2 mb-2">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-lg"
          aria-label="Toggle API debugger"
        >
          ð API Debug ({apiCalls.length})
        </button>
        
        <button
          onClick={onDeleteObjects}
          disabled={createdObjects.length === 0}
          className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-lg disabled:cursor-not-allowed"
          aria-label="Delete all created objects"
        >
          ðï¸ Delete Objects ({createdObjects.length})
        </button>
      </div>

      {/* Expanded Panel */}
      {isExpanded && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 w-96 max-h-96 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">API Call History</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">Last 10 API calls</p>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {apiCalls.length === 0 ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                No API calls yet
              </div>
            ) : (
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {apiCalls.map((call) => (
                  <div
                    key={call.id}
                    className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                    onClick={() => setSelectedCall(selectedCall?.id === call.id ? null : call)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${call.success ? 'bg-green-500' : 'bg-red-500'}`} />
                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {call.method} {call.endpoint}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(call.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    
                    {selectedCall?.id === call.id && (
                      <div className="mt-3 space-y-2">
                        <div>
                          <h4 className="text-xs font-semibold text-gray-700 dark:text-gray-300">Request:</h4>
                          <pre className="text-xs bg-gray-100 dark:bg-gray-900 p-2 rounded overflow-x-auto">
                            {formatJson(call.data)}
                          </pre>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold text-gray-700 dark:text-gray-300">Response:</h4>
                          <pre className="text-xs bg-gray-100 dark:bg-gray-900 p-2 rounded overflow-x-auto">
                            {formatJson(call.response)}
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ApiDebugger;
