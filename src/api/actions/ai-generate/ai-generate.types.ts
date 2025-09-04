export interface AiGenerateRequest {
  file: File
}

export interface AiGenerateResponse {
  parsed_resume: ParsedResume
  review: Review
  interviewQuestions: InterviewQuestionGroup[]
}

export interface ParsedResume {
  name: string
  email: string
  phone: string
  summary: string
  skills: string[]
  work_experience: WorkExperience[]
  projects: ProjectExperience[]
  education: EducationItem[]
  certifications: CertificationItem[]
  awards: AwardItem[]
  languages: string[]
  location: string
}

export interface WorkExperience {
  company: string
  position: string
  duration: string
  role_description: string
}

export interface ProjectExperience {
  name: string
  description: string
  team_size: number
  time_of_project: string
}

export interface EducationItem {
  degree: string
  institution: string
  year: string
}

export interface CertificationItem {
  name: string
}

export interface AwardItem {
  name: string
}

export interface Review {
  score: number
  strengths: string[]
  weaknesses: string[]
  suggestions: string[]
}


export interface InterviewQuestionGroup {
  topic: string
  topic_en: string
  questions: InterviewQuestion[]
}

export interface InterviewQuestion {
  question: string
  difficulty: string
}


