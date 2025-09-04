'use client'

import {
  Search,
  Upload,
  Star,
  AlertTriangle,
  FileText,
  MessageCircle,
  Download,
  Sparkles,
  CheckCircle,
  Clock,
  Zap,
  TrendingUp,
  Brain,
  Target,
  Eye,
  BarChart3,
  Users,
  Award,
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  Code,
  Trophy,
  Globe,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useRef, useState, useEffect } from 'react'
import { useMutation } from '@/hooks'
import type { AiGenerateResponse } from '@/api/actions/ai-generate/ai-generate.types'

export default function CVAssistant() {
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<AiGenerateResponse | null>(null)
  const [progress, setProgress] = useState(0)
  const [currentTip, setCurrentTip] = useState(0)
  const [analysisStage, setAnalysisStage] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(60)
  const [funFacts, setFunFacts] = useState(0)
  const [showResumeDetails, setShowResumeDetails] = useState(false)

  const { mutateAsync, isPending, error } = useMutation('uploadResume')

  const loadingTips = [
    '💡 Did you know? A well-structured CV increases your chances by 40%',
    '🎯 Pro tip: Use action verbs to make your achievements stand out',
    '📊 Our AI analyzes 50+ factors to give you the best feedback',
    '✨ Tailoring your CV to each job can double your interview rate',
    '🚀 Companies spend only 6 seconds scanning a CV - make it count!',
    '🎨 Clean formatting is just as important as great content',
    '📈 Quantifying achievements makes your CV 3x more impactful',
    '🔍 Keywords matching increases ATS pass rate by 60%',
    '💼 Professional email addresses boost credibility instantly',
    '📝 Bullet points are 5x more effective than paragraphs',
  ]

  const analysisStages = [
    {
      icon: Eye,
      text: 'Scanning CV content...',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: BarChart3,
      text: 'Analyzing structure and format...',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Users,
      text: 'Evaluating skills and experience...',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Award,
      text: 'Generating relevant interview questions...',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: Sparkles,
      text: 'Finalizing assessment report...',
      color: 'from-pink-500 to-pink-600',
    },
  ]

  const funFactsData = [
    '🎯 Recruiters spend average 7.4 seconds reviewing a CV',
    '📊 75% of CVs never reach human eyes due to ATS filtering',
    '🚀 CVs with quantified achievements get 40% more interviews',
    '💡 The top 1/3 of your CV gets 80% of attention',
    '🎨 Well-designed CVs increase callback rates by 30%',
    '📈 Action verbs make your CV 60% more impactful',
  ]

  useEffect(() => {
    let interval: NodeJS.Timeout
    let stageInterval: NodeJS.Timeout
    let timerInterval: NodeJS.Timeout

    if (isPending) {
      setProgress(0)
      setTimeRemaining(60)
      setAnalysisStage(0)

      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 95) return prev
          return prev + Math.random() * 2 + 0.5
        })
      }, 300)

      stageInterval = setInterval(() => {
        setAnalysisStage(prev => (prev + 1) % analysisStages.length)
      }, 12000)

      timerInterval = setInterval(() => {
        setTimeRemaining(prev => Math.max(0, prev - 1))
      }, 1000)

      const tipInterval = setInterval(() => {
        setCurrentTip(prev => (prev + 1) % loadingTips.length)
      }, 4000)

      const factInterval = setInterval(() => {
        setFunFacts(prev => (prev + 1) % funFactsData.length)
      }, 6000)

      return () => {
        clearInterval(interval)
        clearInterval(stageInterval)
        clearInterval(timerInterval)
        clearInterval(tipInterval)
        clearInterval(factInterval)
      }
    }
  }, [isPending, loadingTips.length, funFactsData.length])

  async function handleAnalyze() {
    if (!file) return
    try {
      console.log('Starting analysis...')
      setProgress(0)
      const res = await mutateAsync({ file })
      console.log('API Response:', res)

      const responseData = res.data || res
      console.log('Response data:', responseData)

      setResult(responseData as AiGenerateResponse)
      setProgress(100)
    } catch (err) {
      console.error('Analysis error:', err)
      setProgress(0)
    }
  }

  const currentStageData = analysisStages[analysisStage]
  const StageIcon = currentStageData?.icon || Brain

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200/60 px-6 py-4 sticky top-0 z-50">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <Brain className="h-4 w-4 text-white" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">CV Assistant</h1>
            </div>
            <nav className="flex space-x-1">
              <Button
                variant="ghost"
                className="text-blue-600 bg-blue-50 hover:bg-blue-100"
              >
                CV Assist
              </Button>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                placeholder="Search"
                className="pl-10 w-64 bg-slate-50/50 border-slate-200 focus:border-blue-300 focus:ring-blue-200"
              />
            </div>
            <Button
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-200/50"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload CV
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={e => setFile(e.target.files?.[0] ?? null)}
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-4">
        <div className="mb-5">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
                CV Review & Interview Suggestions
              </h2>
              <p className="text-slate-600 text-lg">
                Drag and drop your CV into the center area for analysis. Results
                will be displayed immediately on both sides.
              </p>
              <div className="flex items-center space-x-4 text-sm text-slate-500">
                <div className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>AI-Powered Analysis</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Zap className="h-4 w-4 text-yellow-500" />
                  <span>Instant Results</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Target className="h-4 w-4 text-blue-500" />
                  <span>Professional Insights</span>
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              className="text-slate-600 bg-white/50 hover:bg-white border-slate-200"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Help
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12">
            <Card className="shadow-lg shadow-slate-200/50 border-slate-200/60 bg-white/70 backdrop-blur-sm h-[650px] flex flex-col">
              <CardHeader className="pb-4 bg-gradient-to-r from-slate-50 to-blue-50/30 rounded-t-lg flex-shrink-0">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center text-lg font-semibold">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                      <FileText className="h-4 w-4 text-white" />
                    </div>
                    Upload & View CV
                  </CardTitle>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-fit bg-white/50 hover:bg-white border-slate-200 mt-2"
                  onClick={handleAnalyze}
                  disabled={!file || isPending}
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  {isPending ? 'Analyzing...' : 'Analyze'}
                </Button>
              </CardHeader>
              <CardContent className="flex-1 overflow-hidden p-6">
                {isPending ? (
                  <div className="space-y-6">
                    <div className="text-center">
                      <div
                        className={`w-20 h-20 bg-gradient-to-br ${currentStageData?.color || 'from-blue-500 to-blue-600'} rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse shadow-lg`}
                      >
                        <StageIcon className="h-10 w-10 text-white animate-bounce" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">
                        {currentStageData?.text || 'AI is analyzing your CV...'}
                      </h3>
                      <div className="flex items-center justify-center space-x-4 mb-4">
                        <div className="flex items-center space-x-2 text-slate-600">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm font-medium">
                            {Math.floor(timeRemaining / 60)}:
                            {(timeRemaining % 60).toString().padStart(2, '0')}
                          </span>
                        </div>
                        <div className="text-slate-400">•</div>
                        <div className="text-sm text-slate-500">
                          {Math.round(progress)}% complete
                        </div>
                      </div>
                      <Progress value={progress} className="w-full h-3 mb-4" />
                      <div className="flex justify-center space-x-2 mb-6">
                        {analysisStages.map((_, idx) => (
                          <div
                            key={idx}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              idx === analysisStage
                                ? 'bg-blue-500 scale-125'
                                : idx < analysisStage
                                  ? 'bg-green-500'
                                  : 'bg-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 transform transition-all duration-500">
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Sparkles className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900 mb-1">
                              Helpful Tip:
                            </p>
                            <p className="text-sm text-slate-700 leading-relaxed">
                              {loadingTips[currentTip]}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200 transform transition-all duration-500">
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <BarChart3 className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900 mb-1">
                              Fun Fact:
                            </p>
                            <p className="text-sm text-slate-700 leading-relaxed">
                              {funFactsData[funFacts]}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <ScrollArea className="h-full">
                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center bg-gradient-to-br from-slate-50 to-blue-50/30 hover:border-blue-300 transition-colors">
                      <div className="w-16 h-16 bg-gradient-to-br from-slate-400 to-slate-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Upload className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">
                        Upload Your CV
                      </h3>
                      <p className="text-slate-600 mb-2">
                        Drag & drop CV (PDF/DOCX) or click to select
                      </p>
                      <p className="text-sm text-slate-500 mb-6">
                        CV preview will be displayed here after upload. Supports
                        text extraction for automatic analysis.
                      </p>

                      {file && (
                        <div className="mb-4 p-3 bg-white rounded-lg border border-slate-200 shadow-sm">
                          <div className="flex items-center space-x-2">
                            <FileText className="h-4 w-4 text-blue-600" />
                            <span className="text-sm font-medium text-slate-900">
                              {file.name}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="flex justify-center space-x-3">
                        <Button
                          variant="outline"
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-white hover:bg-slate-50 border-slate-200"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          {file ? 'Choose Another File' : 'Upload CV'}
                        </Button>
                        <Button
                          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-200/50"
                          onClick={handleAnalyze}
                          disabled={!file || isPending}
                        >
                          <Sparkles className="h-4 w-4 mr-2" />
                          Analyze Now
                        </Button>
                      </div>
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>
          </div>
          <div className="col-span-6">
            <Card className="shadow-lg shadow-slate-200/50 border-slate-200/60 bg-white/70 backdrop-blur-sm h-[650px] flex flex-col">
              <CardHeader className="pb-4 bg-gradient-to-r from-slate-50 to-blue-50/30 rounded-t-lg flex-shrink-0">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center text-lg font-semibold">
                    <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center mr-3">
                      <Star className="h-4 w-4 text-white" />
                    </div>
                    CV Review
                  </CardTitle>
                  <Badge className="bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 hover:from-orange-200 hover:to-amber-200 font-medium">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Score: {result?.review?.score ?? 0}
                  </Badge>
                </div>
                {result && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-fit mt-3 bg-white/50 hover:bg-white border-slate-200"
                    onClick={() => setShowResumeDetails(true)}
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    View Resume Details
                  </Button>
                )}
              </CardHeader>
              <CardContent className="flex-1 overflow-hidden p-6">
                <ScrollArea className="h-full">
                  <div className="space-y-6 pr-4">
                    {error && (
                      <div className="p-4 bg-red-50 rounded-xl border border-red-200 shadow-sm">
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          <p className="text-sm text-red-700 font-medium">
                            Error: {error.message}
                          </p>
                        </div>
                      </div>
                    )}

                    {result && (
                      <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <p className="text-sm text-green-700 font-medium">
                            Analysis completed successfully!
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-900 flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        Strengths
                      </h4>
                      <div className="space-y-3">
                        {(result?.review?.strengths ?? []).map((s, idx) => (
                          <div
                            key={idx}
                            className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100 shadow-sm"
                          >
                            <p className="text-sm text-slate-700 leading-relaxed">
                              {s}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-900 flex items-center">
                        <AlertTriangle className="h-4 w-4 text-amber-500 mr-2" />
                        Areas for Improvement
                      </h4>
                      <div className="space-y-3">
                        {(result?.review?.weaknesses ?? []).map((w, idx) => (
                          <div
                            key={idx}
                            className="flex items-start space-x-3 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border border-amber-200 shadow-sm"
                          >
                            <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                            <p className="text-sm text-slate-700 leading-relaxed">
                              {w}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          <div className="col-span-6">
            <Card className="shadow-lg shadow-slate-200/50 border-slate-200/60 bg-white/70 backdrop-blur-sm h-[650px] flex flex-col">
              <CardHeader className="pb-4 bg-gradient-to-r from-slate-50 to-blue-50/30 rounded-t-lg flex-shrink-0">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center text-lg font-semibold">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                      <MessageCircle className="h-4 w-4 text-white" />
                    </div>
                    Suggested Interview Questions
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-hidden p-6">
                <ScrollArea className="h-full">
                  <div className="space-y-4 pr-4">
                    {(result?.interviewQuestions ?? [])
                      .flatMap(g => g.questions)
                      .map((q, idx) => (
                        <div
                          key={idx}
                          className="flex items-start space-x-3 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-100 shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <MessageCircle className="h-3 w-3 text-white" />
                          </div>
                          <p className="text-sm text-slate-700 leading-relaxed">
                            {q.question}
                          </p>
                        </div>
                      ))}

                    {!result && (
                      <div className="text-center py-8">
                        <Clock className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                        <p className="text-slate-500 text-sm">
                          Interview questions will appear after CV analysis
                        </p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Resume Details Dialog */}
      <Dialog open={showResumeDetails} onOpenChange={setShowResumeDetails}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center text-xl font-bold">
              <FileText className="h-6 w-6 mr-3 text-blue-600" />
              Analyzed CV Details
            </DialogTitle>
          </DialogHeader>

          <ScrollArea className="max-h-[70vh] pr-4">
            {result?.parsed_resume && (
              <div className="space-y-6">
                {/* Personal Information */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                    <User className="h-5 w-5 mr-2 text-blue-600" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <User className="h-4 w-4 text-slate-500" />
                      <span className="font-medium text-slate-900">
                        {result.parsed_resume.name}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-4 w-4 text-slate-500" />
                      <span className="text-slate-700">
                        {result.parsed_resume.email}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-4 w-4 text-slate-500" />
                      <span className="text-slate-700">
                        {result.parsed_resume.phone}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-4 w-4 text-slate-500" />
                      <span className="text-slate-700">
                        {result.parsed_resume.location}
                      </span>
                    </div>
                  </div>
                  {result.parsed_resume.summary && (
                    <div className="mt-4 p-4 bg-white rounded-lg border border-slate-200">
                      <h4 className="font-medium text-slate-900 mb-2">
                        Tóm tắt
                      </h4>
                      <p className="text-slate-700 text-sm leading-relaxed">
                        {result.parsed_resume.summary}
                      </p>
                    </div>
                  )}
                </div>

                {/* Skills */}
                {result.parsed_resume.skills &&
                  result.parsed_resume.skills.length > 0 && (
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                        <Code className="h-5 w-5 mr-2 text-green-600" />
                        Skills
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {result.parsed_resume.skills.map((skill, idx) => (
                          <Badge
                            key={idx}
                            variant="secondary"
                            className="bg-green-100 text-green-800 hover:bg-green-200"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Work Experience */}
                {result.parsed_resume.work_experience &&
                  result.parsed_resume.work_experience.length > 0 && (
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                        <Briefcase className="h-5 w-5 mr-2 text-purple-600" />
                        Work Experience
                      </h3>
                      <div className="space-y-4">
                        {result.parsed_resume.work_experience.map(
                          (exp, idx) => (
                            <div
                              key={idx}
                              className="bg-white rounded-lg p-4 border border-slate-200"
                            >
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-semibold text-slate-900">
                                  {exp.position}
                                </h4>
                                <Badge variant="outline" className="text-xs">
                                  {exp.duration}
                                </Badge>
                              </div>
                              <p className="text-blue-600 font-medium text-sm mb-2">
                                {exp.company}
                              </p>
                              <p className="text-slate-700 text-sm leading-relaxed">
                                {exp.role_description}
                              </p>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                {/* Projects */}
                {result.parsed_resume.projects &&
                  result.parsed_resume.projects.length > 0 && (
                    <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                        <Trophy className="h-5 w-5 mr-2 text-orange-600" />
                        Projects
                      </h3>
                      <div className="space-y-4">
                        {result.parsed_resume.projects.map((project, idx) => (
                          <div
                            key={idx}
                            className="bg-white rounded-lg p-4 border border-slate-200"
                          >
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-semibold text-slate-900">
                                {project.name}
                              </h4>
                              <div className="flex space-x-2 text-xs text-slate-500">
                                <span>{project.time_of_project}</span>
                                <span>•</span>
                                <span>{project.team_size} người</span>
                              </div>
                            </div>
                            <p className="text-slate-700 text-sm leading-relaxed">
                              {project.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Education */}
                {result.parsed_resume.education &&
                  result.parsed_resume.education.length > 0 && (
                    <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-6 border border-indigo-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                        <GraduationCap className="h-5 w-5 mr-2 text-indigo-600" />
                        Education
                      </h3>
                      <div className="space-y-3">
                        {result.parsed_resume.education.map((edu, idx) => (
                          <div
                            key={idx}
                            className="bg-white rounded-lg p-4 border border-slate-200"
                          >
                            <div className="flex justify-between items-center">
                              <div>
                                <h4 className="font-semibold text-slate-900">
                                  {edu.degree}
                                </h4>
                                <p className="text-slate-600 text-sm">
                                  {edu.institution}
                                </p>
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {edu.year}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Certifications */}
                {result.parsed_resume.certifications &&
                  result.parsed_resume.certifications.length > 0 && (
                    <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                        <Award className="h-5 w-5 mr-2 text-teal-600" />
                        Certifications
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {result.parsed_resume.certifications.map(
                          (cert, idx) => (
                            <div
                              key={idx}
                              className="bg-white rounded-lg p-3 border border-slate-200"
                            >
                              <p className="text-slate-700 text-sm font-medium">
                                {cert.name}
                              </p>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                {/* Awards */}
                {result.parsed_resume.awards &&
                  result.parsed_resume.awards.length > 0 && (
                    <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6 border border-amber-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                        <Trophy className="h-5 w-5 mr-2 text-amber-600" />
                        Awards
                      </h3>
                      <div className="space-y-3">
                        {result.parsed_resume.awards.map((award, idx) => (
                          <div
                            key={idx}
                            className="bg-white rounded-lg p-3 border border-slate-200"
                          >
                            <p className="text-slate-700 text-sm font-medium">
                              {award.name}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Languages */}
                {result.parsed_resume.languages &&
                  result.parsed_resume.languages.length > 0 && (
                    <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl p-6 border border-rose-200">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                        <Globe className="h-5 w-5 mr-2 text-rose-600" />
                        Languages
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {result.parsed_resume.languages.map((lang, idx) => (
                          <Badge
                            key={idx}
                            variant="secondary"
                            className="bg-rose-100 text-rose-800 hover:bg-rose-200"
                          >
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  )
}
