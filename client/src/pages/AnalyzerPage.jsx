import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { ResumeDropzone } from '../components/upload/ResumeDropzone';
import { AnalysisResults } from '../components/analysis/AnalysisResults';
import { Card, Textarea, Button, Alert, LoadingSpinner } from '../components/ui';
import { uploadResume } from '../api/resumeApi';
import { analyzeResume } from '../api/analyzeApi';
import { getApiErrorMessage } from '../api/axiosClient';

const STAGE = {
  UPLOADING: 'Extracting text from your resume...',
  ANALYZING: 'Running AI analysis...',
};

export function AnalyzerPage() {
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [jobDescription, setJobDescription] = useState('');

  const [status, setStatus] = useState('form'); // 'form' | 'loading' | 'results'
  const [loadingStage, setLoadingStage] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const handleFileSelect = (selected, error) => {
    setFile(selected);
    setFileError(error);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setApiError(null);
    setStatus('loading');

    try {
      setLoadingStage(STAGE.UPLOADING);
      const { extractedText } = await uploadResume(file);

      setLoadingStage(STAGE.ANALYZING);
      const result = await analyzeResume({ resumeText: extractedText, jobDescription });

      setAnalysis(result);
      setStatus('results');
    } catch (err) {
      setApiError(getApiErrorMessage(err));
      setStatus('form');
    } finally {
      setLoadingStage(null);
    }
  };

  const handleReset = () => {
    setFile(null);
    setFileError(null);
    setJobDescription('');
    setAnalysis(null);
    setApiError(null);
    setStatus('form');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 bg-slate-50">
        <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
          {status !== 'results' && (
            <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700">
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
          )}

          {status === 'loading' && (
            <Card padding="lg" className="flex flex-col items-center py-16">
              <LoadingSpinner size="lg" label={loadingStage} />
            </Card>
          )}

          {status === 'form' && (
            <>
              <h1 className="font-display text-3xl font-bold text-slate-900">Analyze your resume</h1>
              <p className="mt-2 text-slate-500">
                Upload a PDF resume and optionally paste a job description for a targeted match score.
              </p>

              {apiError && <Alert variant="error" className="mt-6">{apiError}</Alert>}

              <Card className="mt-8" padding="lg">
                <div className="space-y-6">
                  <div>
                    <p className="mb-2 text-sm font-medium text-slate-700">Resume (PDF)</p>
                    <ResumeDropzone
                      file={file}
                      onFileSelect={handleFileSelect}
                      onRemove={() => handleFileSelect(null, null)}
                      error={fileError}
                    />
                  </div>

                  <Textarea
                    label="Job description (optional)"
                    placeholder="Paste the job description here to get a job match score and keyword gap analysis..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    rows={8}
                  />

                  <Button size="lg" fullWidth icon={Sparkles} disabled={!file} onClick={handleAnalyze}>
                    Analyze my resume
                  </Button>
                </div>
              </Card>
            </>
          )}

          {status === 'results' && analysis && (
            <AnalysisResults analysis={analysis} fileName={file?.name} onReset={handleReset} />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}