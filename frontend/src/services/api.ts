import type { Document } from '../types/document'

const API_BASE_URL = 'http://localhost:8000/api/v1'

export async function uploadDocument(file: File) {
  const formData = new FormData()

  // The field name must match FastAPI's UploadFile parameter.
  formData.append('file', file)

  const response = await fetch(
    `${API_BASE_URL}/documents/upload`,
    {
      method: 'POST',
      body: formData,
    }
  )

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.detail || 'Document upload failed')
  }

  return response.json()


}


export async function getDocuments(): Promise<Document[]> {
  const response = await fetch(`${API_BASE_URL}/documents/`)

  if (!response.ok) {
    throw new Error('Failed to fetch documents')
  }

  const data: { documents: Document[] } = await response.json()

  return data.documents
}

export interface AskResponse {
  question: string
  answer: string
  sources: string[]
}

export async function askQuestion(
  question: string,
  documentId?: number
): Promise<AskResponse> {
  const response = await fetch(`${API_BASE_URL}/ask/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      question,
      document_id: documentId ?? null,
      limit: 5,
    }),
  })

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.detail || 'Failed to get AI response')
  }

  return response.json()
}


export async function deleteDocument(documentId: number): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/documents/${documentId}`,
    {
      method: 'DELETE',
    }
  )

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.detail || 'Failed to delete document')
  }
}
