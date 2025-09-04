import { accountMutations } from './admin-account/admin-account.mutations'

import { aiGenerateMutations } from './ai-generate/ai-generate.mutations'

export const mutations = {
  ...accountMutations,
  ...aiGenerateMutations,
  // API_COLLECTION_MUTATIONS
} as const

export type AxiosMutationsType = typeof mutations
