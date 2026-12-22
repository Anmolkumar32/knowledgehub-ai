export interface Document {
  id: number
  title: string
  description: string
  file_path: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  content: string | null
}