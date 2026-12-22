
import { useEffect, useState } from 'react'
import { Send, Bot, User, Plus, Trash2 } from 'lucide-react'
import { askQuestion, getDocuments } from '../services/api'
import type { Document } from '../types/document'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

function ChatAssistant() {
  const [question, setQuestion] = useState('')

  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const savedMessages = localStorage.getItem(
        'knowledgehub_chat_history'
      )

      return savedMessages ? JSON.parse(savedMessages) as Message[] : []
    } catch {
      return []
    }
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [documents, setDocuments] = useState<Document[]>([])
  const [selectedDocument, setSelectedDocument] = useState('')
  const [documentsLoading, setDocumentsLoading] = useState(true)

  // Send question to AI
  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    const userQuestion = question.trim()

    if (!userQuestion || loading) return

    setMessages((previous) => [
      ...previous,
      { role: 'user', content: userQuestion },
    ])

    setQuestion('')
    setLoading(true)
    setError('')

    try {
      const response = await askQuestion(
        userQuestion,
        selectedDocument ? Number(selectedDocument) : undefined
      )

      setMessages((previous) => [
        ...previous,
        { role: 'assistant', content: response.answer },
      ])
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to get AI response'
      )
    } finally {
      setLoading(false)
    }
  }

  function handleNewChat() {
  setMessages([])
  setQuestion('')
  setError('')
  setLoading(false)

  localStorage.removeItem('knowledgehub_chat_history')
}

function handleClearChat() {
  const confirmed = window.confirm(
    'Are you sure you want to clear this conversation?'
  )

  if (!confirmed) return

  setMessages([])
  setQuestion('')
  setError('')

  localStorage.removeItem('knowledgehub_chat_history')
}
  // Load available documents
  useEffect(() => {
    async function loadDocuments() {
      try {
        const data = await getDocuments()
        setDocuments(data)
      } catch (err) {
        console.error('Failed to load documents:', err)
      } finally {
        setDocumentsLoading(false)
      }
    }

    loadDocuments()
  }, [])

  // Save conversation whenever messages change
  useEffect(() => {
    localStorage.setItem(
      'knowledgehub_chat_history',
      JSON.stringify(messages)
    )
  }, [messages])

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col rounded-xl bg-slate-900">

      {/* Header */}
      {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 p-5">
            <div className="flex items-center gap-3">
              <Bot className="text-blue-400" size={28} />

              <div>
                <h1 className="text-xl font-bold text-white">
                  AI Assistant
                </h1>
                <p className="text-sm text-slate-400">
                  Ask questions about your documents
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleNewChat}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
              >
                <Plus size={16} />
                New Chat
              </button>

              <button
                onClick={handleClearChat}
                disabled={messages.length === 0}
                className="flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-sm text-red-400 hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={16} />
                Clear Chat
              </button>
            </div>
          </div>


          {/* Chat messages */}
          <div className="flex-1 space-y-5 overflow-y-auto p-6">

            {messages.length === 0 && (
              <div className="flex items-start gap-3">
                <Bot className="mt-1 text-blue-400" size={22} />
                <div className="rounded-lg bg-slate-800 p-4">
                  <p className="text-white">
                    Hello! I'm your KnowledgeHub AI assistant.
                    Upload a document and ask me anything about it.
                  </p>
                </div>
              </div>
            )}
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {message.role === 'assistant' && (
              <Bot className="mt-1 shrink-0 text-blue-400" size={22} />
            )}

            <div
              className={`max-w-[80%] whitespace-pre-wrap rounded-lg p-4 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-white'
              }`}
            >
              {message.content}
            </div>

            {message.role === 'user' && (
              <User className="mt-1 shrink-0 text-blue-400" size={22} />
            )}
          </div>
        ))}

        {loading && (
          <p className="text-sm text-slate-400">
            AI is thinking...
          </p>
        )}

        {error && (
          <p className="text-sm text-red-400">{error}</p>
        )}
      </div>

      {/* Document selector */}
      <div className="border-t border-slate-800 p-5">
        <label className="mb-2 block text-sm text-slate-400">
          Search in document
        </label>

        <select
          value={selectedDocument}
          onChange={(event) => setSelectedDocument(event.target.value)}
          disabled={documentsLoading}
          className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
        >
          <option value="">All Documents</option>

          {documents.map((doc) => (
            <option key={doc.id} value={doc.id}>
              {doc.title}
            </option>
          ))}
        </select>
      </div>

      {/* Question input */}
      <div className="border-t border-slate-800 p-5">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask something about your documents..."
            className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
          />

          <button
            type="submit"
            disabled={!question.trim() || loading}
            className="rounded-lg bg-blue-600 px-5 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </form>
      </div>

    </div>
  )
}

export default ChatAssistant
