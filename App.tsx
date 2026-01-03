
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, Link } from 'react-router-dom';
import { 
  Logo, 
  Button, 
  Progress, 
  Card, 
  Badge 
} from './components/UI';
import { SURVEY_SECTIONS, ENSIA_BLUE } from './constants';
import { SectionView } from './components/SectionView';
import { 
  ChevronRight, 
  ChevronLeft, 
  Send, 
  Clock, 
  CheckCircle2, 
  ShieldCheck,
  Loader2,
  AlertCircle,
  Database
} from 'lucide-react';

/**
 * =============================================================================
 * BACKEND SETUP INSTRUCTIONS (Google Sheets):
 * =============================================================================
 * 1. Open your Google Sheet "ENSIA Survey Responses".
 * 2. Click "Extensions" > "Apps Script".
 * 3. Delete everything and paste the following code:
 * 
 * function doPost(e) {
 *   var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 *   var rawData = JSON.parse(e.postData.contents);
 *   var data = rawData.data;
 *   
 *   // Headers if the sheet is empty
 *   if (sheet.getLastRow() == 0) {
 *     sheet.appendRow(["Timestamp", "ID", "Year", "Age", "Experience", "Search Methods", "Challenges", "Time Spent", "Missed Opportunities", "Difficulty Scale", "Features", "Filters", "Mobile Importance", "Notifications", "Company Info", "Primary Device", "Comfort", "Accessibility", "Language", "Nav Clarity", "Offer Clarity", "Likes", "Improvements", "Usage Likelihood", "Extra Features", "Other Comments", "Launch Notify", "Email"]);
 *   }
 *   
 *   sheet.appendRow([
 *     new Date(), rawData.id, data.q1, data.q2, data.q4, 
 *     Array.isArray(data.q5) ? data.q5.join(', ') : data.q5,
 *     Array.isArray(data.q6) ? data.q6.join(', ') : data.q6,
 *     data.q7, data.q8, data.q9,
 *     Array.isArray(data.q10) ? data.q10.join(', ') : data.q10,
 *     Array.isArray(data.q11) ? data.q11.join(', ') : data.q11,
 *     data.q12, data.q13,
 *     Array.isArray(data.q14) ? data.q14.join(', ') : data.q14,
 *     data.q15, data.q16, data.q17, data.q18,
 *     data.q20, data.q21, data.q22, data.q23, data.q24, data.q25, data.q26, data.q27, data.q28
 *   ]);
 *   
 *   return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
 * }
 * 
 * 4. Click "Deploy" > "New Deployment".
 * 5. Select "Web App".
 * 6. Execute as: "Me", Who has access: "Anyone".
 * 7. Deploy and copy the "Web App URL".
 * 8. Paste it below in the SHEET_WEBAPP_URL variable.
 * =============================================================================
 */

const SHEET_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbyeCY1KgpBtG0E8VD3MAHT2OYojodObsVjcC2ltQdHn9RGPUH3AMtU7Y32tsQo5qqQ/exec';

const PROGRESS_KEY = 'ensia_survey_progress';

const saveResponses = (responses: Record<string, any>) => {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(responses));
};

const loadResponses = () => {
  const saved = localStorage.getItem(PROGRESS_KEY);
  return saved ? JSON.parse(saved) : {};
};

// --- Pages ---

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="text-center space-y-8 mb-16 animate-in fade-in duration-700">
        <div className="inline-flex items-center gap-2 mb-4">
          <Badge>HCI Project 2025-2026</Badge>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          ENSIA Career Portal <br/>
          <span className="text-ensia-blue">User Research Survey</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Help us build the perfect career platform for ENSIA students. Your feedback is anonymously sent directly to our research database.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          <Card className="p-6 text-center space-y-2 border-ensia-blue/10 hover:border-ensia-blue/30 transition-all">
            <Clock className="w-8 h-8 text-ensia-blue mx-auto mb-2" />
            <h3 className="font-bold">5-7 Minutes</h3>
            <p className="text-sm text-slate-500">Fast and concise questions</p>
          </Card>
          <Card className="p-6 text-center space-y-2 border-ensia-blue/10 hover:border-ensia-blue/30 transition-all">
            <Database className="w-8 h-8 text-ensia-blue mx-auto mb-2" />
            <h3 className="font-bold">Automated Sync</h3>
            <p className="text-sm text-slate-500">Responses saved to research sheet</p>
          </Card>
          <Card className="p-6 text-center space-y-2 border-ensia-blue/10 hover:border-ensia-blue/30 transition-all">
            <CheckCircle2 className="w-8 h-8 text-ensia-blue mx-auto mb-2" />
            <h3 className="font-bold">Design Driven</h3>
            <p className="text-sm text-slate-500">Shape the platform's UI/UX</p>
          </Card>
        </div>

        <div className="pt-10">
          <Button onClick={() => navigate('/survey/1')} className="px-12 py-7 text-xl rounded-2xl shadow-xl shadow-blue-100 font-bold">
            Start Survey
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
};

const SurveyPage: React.FC<{ sectionId: number }> = ({ sectionId }) => {
  const navigate = useNavigate();
  const [responses, setResponses] = useState<Record<string, any>>(() => loadResponses());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const sectionIndex = sectionId - 1;
  const section = SURVEY_SECTIONS[sectionIndex];
  
  const handleUpdate = (id: string, value: any) => {
    setResponses(prev => {
      const next = { ...prev, [id]: value };
      saveResponses(next);
      return next;
    });
    if (errors[id]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    section.questions.forEach(q => {
      if (q.required && (!responses[q.id] || (Array.isArray(responses[q.id]) && responses[q.id].length === 0))) {
        newErrors[q.id] = 'Required';
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onNext = async () => {
  if (validate()) {
    if (sectionId < SURVEY_SECTIONS.length) {
      navigate(`/survey/${sectionId + 1}`);
      window.scrollTo(0, 0);
    } else {
      setIsSubmitting(true);
      setSubmitError(null);
      
      console.log('=== SUBMISSION STARTING ===');
      
      try {
        const finalPayload = {
          id: Math.random().toString(36).substr(2, 9),
          data: responses
        };

        console.log('Payload:', finalPayload);
        console.log('URL:', SHEET_WEBAPP_URL);

        // Check if URL is configured
        if (SHEET_WEBAPP_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
          setSubmitError('⚠️ Please configure SHEET_WEBAPP_URL in App.tsx');
          setIsSubmitting(false);
          return;
        }

        // Send the data
        await fetch(SHEET_WEBAPP_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(finalPayload)
        });

        console.log('=== SUBMISSION COMPLETE ===');

        // Wait a moment then proceed
        await new Promise(r => setTimeout(r, 1000));
        localStorage.removeItem(PROGRESS_KEY);
        navigate('/thank-you');
        
      } catch (err) {
        console.error('=== SUBMISSION ERROR ===');
        console.error('Error details:', err);
        setSubmitError(`Failed to submit: ${err.message}. Check console for details.`);
      } finally {
        setIsSubmitting(false);
      }
    }
  }
};

  const onBack = () => {
    if (sectionId > 1) {
      navigate(`/survey/${sectionId - 1}`);
      window.scrollTo(0, 0);
    } else {
      navigate('/');
    }
  };

  const progressValue = ((sectionId - 1) / SURVEY_SECTIONS.length) * 100;

  return (
    <div className="max-w-3xl mx-auto py-8 px-6 space-y-8">
      <div className="sticky top-0 bg-[#F8FAFC]/90 backdrop-blur-sm py-4 z-10 space-y-4">
        <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
          <span>Section {sectionId} / {SURVEY_SECTIONS.length}</span>
          <span>{Math.round(progressValue)}% Complete</span>
        </div>
        <Progress value={progressValue} />
      </div>

      {submitError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700 text-sm animate-in shake duration-300">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="font-medium">{submitError}</p>
        </div>
      )}

      <Card className="p-8 md:p-10 shadow-xl border-0 bg-white ring-1 ring-slate-100">
        <SectionView 
          section={section} 
          responses={responses} 
          onUpdateResponse={handleUpdate}
          errors={errors}
        />
      </Card>

      <div className="flex justify-between items-center pt-8">
        <Button variant="ghost" onClick={onBack} disabled={isSubmitting}>
          <ChevronLeft className="w-5 h-5" />
          Back
        </Button>
        <Button onClick={onNext} className="min-w-[160px]" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Syncing...
            </>
          ) : (
            <>
              {sectionId === SURVEY_SECTIONS.length ? 'Finish & Send' : 'Next Step'}
              {sectionId === SURVEY_SECTIONS.length ? <Send className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

const ThankYouPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-2xl mx-auto py-20 px-6 text-center space-y-8 animate-in zoom-in fade-in duration-1000">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 mb-6 ring-8 ring-green-50">
        <CheckCircle2 className="w-14 h-14" />
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">Thank You!<br/>Response Recorded</h1>
      <p className="text-slate-600 text-lg max-w-md mx-auto">
        Your valuable input has been sent directly to our research sheet. It will be used to finalize the ENSIA Career Portal design.
      </p>
      
      <div className="flex justify-center pt-8">
        <Button variant="outline" onClick={() => navigate('/')} className="px-10 rounded-xl">
          Return to Start
        </Button>
      </div>
    </div>
  );
};

const Navbar: React.FC = () => (
  <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 px-6 py-4 shadow-sm">
    <div className="max-w-6xl mx-auto flex justify-between items-center">
      <Link to="/" className="hover:opacity-80 transition-opacity"><Logo /></Link>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Live Database Sync</span>
      </div>
    </div>
  </nav>
);

const Footer: React.FC = () => (
  <footer className="bg-white border-t border-slate-100 py-12 px-6 mt-20">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="space-y-2 text-center md:text-left">
        <Logo className="h-6" />
        <p className="text-xs text-slate-400 font-medium">ENSIA HCI Research Group • 2025-2026</p>
      </div>
      <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
        <span className="cursor-default">Confidential Responses</span>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-[#FDFDFE]">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/survey/1" element={<SurveyPage sectionId={1} />} />
            <Route path="/survey/2" element={<SurveyPage sectionId={2} />} />
            <Route path="/survey/3" element={<SurveyPage sectionId={3} />} />
            <Route path="/survey/4" element={<SurveyPage sectionId={4} />} />
            <Route path="/survey/5" element={<SurveyPage sectionId={5} />} />
            <Route path="/survey/6" element={<SurveyPage sectionId={6} />} />
            <Route path="/thank-you" element={<ThankYouPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
