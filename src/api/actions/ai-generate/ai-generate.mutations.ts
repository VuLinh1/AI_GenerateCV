import { AxiosInstance } from 'axios'
import { AiGenerateRequest, AiGenerateResponse } from './ai-generate.types'

export const aiGenerateMutations = {
  uploadResume: (client: AxiosInstance) => handleUploadResume(client),
}

const handleUploadResume =
  (client: AxiosInstance) => async ({ file }: AiGenerateRequest) => {
    const formData = new FormData()
    formData.append('file', file)

    return await client.post<AiGenerateResponse>('/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  }


