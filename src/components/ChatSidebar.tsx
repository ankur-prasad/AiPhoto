import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, MessageCircle, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react'
import { useKnowledgeMapStore } from '@/stores/knowledgeMapStore'

export default function ChatSidebar() {
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const { 
    conversation_history, 
    sidebar_collapsed, 
    addMessage, 
    processLLMResponse, 
    toggleSidebar,
    current_scale,
    nodes 
  } = useKnowledgeMapStore()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [conversation_history])

  const handleSendMessage = async () => {
    if (!message.trim() || isLoading) return

    const userMessage = message.trim()
    setMessage('')
    setIsLoading(true)

    // Add user message
    addMessage({
      role: 'user',
      content: userMessage
    })

    try {
      // Simulate AI response (replace with actual API call)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const aiResponse = generateMockResponse(userMessage, current_scale, nodes.size)
      
      // Add AI response
      addMessage({
        role: 'assistant',
        content: aiResponse
      })

      // Process response for entity extraction
      processLLMResponse(aiResponse)
      
    } catch (error) {
      console.error('Error sending message:', error)
      addMessage({
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your message. Please try again.'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <motion.div
      initial={false}
      animate={{ 
        width: sidebar_collapsed ? 60 : 400,
        opacity: 1 
      }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="bg-gradient-to-b from-slate-900/95 to-slate-800/95 backdrop-blur-sm border-l border-white/10 flex flex-col"
    >
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <AnimatePresence mode="wait">
          {!sidebar_collapsed && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center space-x-3"
            >
              <div className="p-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-lg">
                <Sparkles size={20} className="text-cyan-400" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">AI Explorer</h3>
                <p className="text-gray-400 text-xs">Ask about consciousness</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <button
          onClick={toggleSidebar}
          className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        >
          {sidebar_collapsed ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>

      {/* Messages */}
      <AnimatePresence>
        {!sidebar_collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 overflow-y-auto p-4 space-y-4"
          >
            {conversation_history.length === 0 ? (
              <div className="text-center text-gray-400 mt-8">
                <MessageCircle size={32} className="mx-auto mb-3 opacity-50" />
                <p className="text-sm mb-2">Start exploring consciousness</p>
                <p className="text-xs opacity-75">
                  Ask questions about the current scale:<br />
                  <span className="text-cyan-400">
                    {current_scale.replace(/_/g, ' ')}
                  </span>
                </p>
              </div>
            ) : (
              conversation_history.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`
                    p-3 rounded-lg max-w-[90%] 
                    ${msg.role === 'user' 
                      ? 'bg-purple-600/30 ml-auto text-white' 
                      : 'bg-slate-700/50 text-gray-100'
                    }
                  `}
                >
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  <div className="text-xs opacity-60 mt-2">
                    {msg.timestamp.toLocaleTimeString()}
                  </div>
                </motion.div>
              ))
            )}
            
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-700/50 p-3 rounded-lg max-w-[90%]"
              >
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                  <span className="text-xs text-gray-400">AI is thinking...</span>
                </div>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input */}
      <AnimatePresence>
        {!sidebar_collapsed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="p-4 border-t border-white/10"
          >
            <div className="flex space-x-2">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about consciousness scales..."
                className="flex-1 bg-slate-800/50 border border-white/20 rounded-lg px-3 py-2 text-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50"
                rows={1}
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={!message.trim() || isLoading}
                className="p-2 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-all duration-200"
              >
                <Send size={16} className="text-white" />
              </button>
            </div>
            
            <div className="mt-2 text-xs text-gray-500">
              Press Enter to send • Shift+Enter for new line
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// Mock response generator (replace with actual AI integration)
function generateMockResponse(userMessage: string, currentScale: any, nodeCount: number): string {
  const responses = [
    `At the ${currentScale.replace(/_/g, ' ')} scale, we observe fascinating interconnections between consciousness and physical reality. This scale contains ${nodeCount} mapped concepts that reveal the intricate nature of awareness.`,
    
    `Your question touches on fundamental aspects of consciousness. The ${currentScale.replace(/_/g, ' ')} level shows how awareness emerges through complex interactions between multiple layers of reality.`,
    
    `This is a profound inquiry into the nature of consciousness. At this scale, we can see how individual awareness connects to larger patterns of cosmic consciousness through neural networks and quantum field interactions.`,
    
    `The relationship between mind and matter becomes particularly interesting at the ${currentScale.replace(/_/g, ' ')} level. Here, we observe how consciousness influences and is influenced by the physical substrate of reality.`,
    
    `Your exploration of this concept reveals the deep connections between different scales of existence. The knowledge map shows ${nodeCount} related concepts that help us understand how consciousness operates at this level.`
  ]
  
  return responses[Math.floor(Math.random() * responses.length)]
}
