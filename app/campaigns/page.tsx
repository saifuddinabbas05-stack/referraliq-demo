'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Attorney, GeneratedEmail, EmailStatus } from '@/lib/types';
import { getAttorneys, generateEmailForAttorney, generateEmailReasoning } from '@/lib/mock-data';
import { getScoreColor, simulateDelay } from '@/lib/utils';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  X, 
  Edit, 
  RefreshCw, 
  Send, 
  Loader2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

type Step = 'selection' | 'generation' | 'review' | 'confirmation' | 'success';

export default function CampaignGenerator() {
  const [step, setStep] = useState<Step>('selection');
  const [attorneys] = useState<Attorney[]>(getAttorneys());
  const [selectedAttorneys, setSelectedAttorneys] = useState<Attorney[]>([]);
  const [generatedEmails, setGeneratedEmails] = useState<GeneratedEmail[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatingMessage, setGeneratingMessage] = useState('');
  const [editingEmailId, setEditingEmailId] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Initialize with top 20 prospects selected
  useEffect(() => {
    setSelectedAttorneys(attorneys.slice(0, 20));
  }, [attorneys]);

  // Toggle attorney selection
  const toggleAttorney = (attorney: Attorney) => {
    setSelectedAttorneys(prev => {
      const exists = prev.find(a => a.id === attorney.id);
      if (exists) {
        return prev.filter(a => a.id !== attorney.id);
      } else {
        return [...prev, attorney];
      }
    });
  };

  // Generate emails
  const handleGenerateEmails = async () => {
    setIsGenerating(true);
    setStep('generation');
    
    const messages = [
      'Analyzing attorney backgrounds...',
      'Identifying key practice areas...',
      'Crafting personalized introductions...',
      'Adding finishing touches...',
    ];

    for (let i = 0; i < messages.length; i++) {
      setGeneratingMessage(messages[i]);
      await simulateDelay(1000);
    }

    // Generate emails
    const emails: GeneratedEmail[] = selectedAttorneys.map((attorney, index) => ({
      id: `email-${index}`,
      attorneyId: attorney.id,
      attorneyName: attorney.name,
      lawFirm: attorney.lawFirm,
      score: attorney.score,
      subject: `Referral Partnership Opportunity - ${attorney.practiceAreas[0]}`,
      body: generateEmailForAttorney(attorney),
      reasoning: generateEmailReasoning(attorney),
      status: 'Needs Review' as EmailStatus,
    }));

    setGeneratedEmails(emails);
    setIsGenerating(false);
    setStep('review');
  };

  // Update email status
  const updateEmailStatus = (emailId: string, status: EmailStatus) => {
    setGeneratedEmails(prev =>
      prev.map(email =>
        email.id === emailId ? { ...email, status } : email
      )
    );
  };

  // Update email content
  const updateEmailContent = (emailId: string, subject: string, body: string) => {
    setGeneratedEmails(prev =>
      prev.map(email =>
        email.id === emailId ? { ...email, subject, body, status: 'Edited' as EmailStatus } : email
      )
    );
    setEditingEmailId(null);
  };

  // Get counts by status
  const getStatusCounts = () => {
    const counts = {
      all: generatedEmails.length,
      needsReview: generatedEmails.filter(e => e.status === 'Needs Review').length,
      approved: generatedEmails.filter(e => e.status === 'Approved').length,
      edited: generatedEmails.filter(e => e.status === 'Edited').length,
      rejected: generatedEmails.filter(e => e.status === 'Rejected').length,
    };
    return counts;
  };

  // Send campaign
  const handleSendCampaign = async () => {
    setShowConfirmation(false);
    setStep('success');
  };

  const statusCounts = getStatusCounts();
  const approvedCount = statusCounts.approved + statusCounts.edited;

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl xl:mr-72">
      {/* Step 1: Selection */}
      {step === 'selection' && (
        <>
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Create Email Campaign</h1>
            <p className="text-gray-500 mt-1">Select attorneys to include in this campaign</p>
          </div>

          {/* Selection Method Tabs */}
          <div className="mb-6">
            <div className="border-b border-gray-200">
              <div className="flex gap-4">
                <button className="px-4 py-2 border-b-2 border-blue-600 text-blue-600 font-medium">
                  From Top Prospects
                </button>
                <button className="px-4 py-2 text-gray-500 hover:text-gray-700">
                  Custom Criteria
                </button>
              </div>
            </div>
          </div>

          {/* Attorney Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
            {attorneys.slice(0, 20).map((attorney) => {
              const isSelected = selectedAttorneys.find(a => a.id === attorney.id);
              return (
                <Card
                  key={attorney.id}
                  className={`cursor-pointer transition-all ${
                    isSelected ? 'ring-2 ring-blue-600 bg-blue-50' : 'hover:shadow-md'
                  }`}
                  onClick={() => toggleAttorney(attorney)}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900 truncate">{attorney.name}</h4>
                        <p className="text-xs text-gray-500 truncate">{attorney.lawFirm}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge className={getScoreColor(attorney.score)}>
                          {attorney.score}
                        </Badge>
                        {isSelected && (
                          <CheckCircle2 className="h-5 w-5 text-blue-600" />
                        )}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {attorney.practiceAreas.slice(0, 2).map((area) => (
                        <Badge key={area} variant="secondary" className="text-xs">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bottom Action Bar */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-40">
            <div className="container mx-auto max-w-7xl flex items-center justify-between">
              <div className="text-sm text-gray-700">
                <span className="font-semibold">{selectedAttorneys.length}</span> attorneys selected
              </div>
              <div className="flex gap-3">
                <Button variant="outline">Cancel</Button>
                <Button
                  onClick={handleGenerateEmails}
                  disabled={selectedAttorneys.length === 0}
                  className="gap-2"
                >
                  Next: Generate Emails
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Step 2: Generation Loading */}
      {step === 'generation' && (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="h-16 w-16 text-blue-600 animate-spin mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">AI is generating personalized emails...</h2>
            <p className="text-gray-600 mb-8">{generatingMessage}</p>
            <div className="w-64 h-2 bg-gray-200 rounded-full mx-auto">
              <div className="h-2 bg-blue-600 rounded-full animate-pulse" style={{ width: '70%' }} />
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Review Emails */}
      {step === 'review' && (
        <>
          <div className="mb-6">
            <Button variant="ghost" onClick={() => setStep('selection')} className="gap-2 mb-4">
              <ArrowLeft className="h-4 w-4" />
              Back to Selection
            </Button>
            <h1 className="text-3xl font-bold text-gray-900">Review Generated Emails ({generatedEmails.length})</h1>
            <p className="text-gray-500 mt-1">Review and edit each email before sending. Nothing will be sent without your approval.</p>
          </div>

          {/* Filter Tabs */}
          <div className="mb-6 flex gap-2 flex-wrap">
            <Badge variant="secondary" className="px-4 py-2">All ({statusCounts.all})</Badge>
            <Badge variant="secondary" className="px-4 py-2">Needs Review ({statusCounts.needsReview})</Badge>
            <Badge variant="secondary" className="px-4 py-2 bg-green-100 text-green-800">Approved ({statusCounts.approved})</Badge>
            <Badge variant="secondary" className="px-4 py-2 bg-blue-100 text-blue-800">Edited ({statusCounts.edited})</Badge>
            <Badge variant="secondary" className="px-4 py-2 bg-red-100 text-red-800">Rejected ({statusCounts.rejected})</Badge>
          </div>

          {/* Email Cards */}
          <div className="space-y-4 mb-24">
            {generatedEmails.map((email) => (
              <Card key={email.id} className="overflow-hidden">
                <CardHeader className="bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{email.attorneyName}</CardTitle>
                      <p className="text-sm text-gray-500">{email.lawFirm}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getScoreColor(email.score)}>{email.score}</Badge>
                      <Badge
                        className={
                          email.status === 'Approved' || email.status === 'Edited'
                            ? 'bg-green-100 text-green-800'
                            : email.status === 'Rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-orange-100 text-orange-800'
                        }
                      >
                        {email.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  {/* Subject */}
                  <div className="mb-4">
                    <label className="text-xs font-semibold text-gray-500 uppercase">Subject</label>
                    {editingEmailId === email.id ? (
                      <input
                        type="text"
                        defaultValue={email.subject}
                        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md"
                        id={`subject-${email.id}`}
                      />
                    ) : (
                      <p className="text-sm font-medium text-gray-900 mt-1">{email.subject}</p>
                    )}
                  </div>

                  {/* Email Body */}
                  <div className="mb-4">
                    <label className="text-xs font-semibold text-gray-500 uppercase">Email Body</label>
                    {editingEmailId === email.id ? (
                      <textarea
                        defaultValue={email.body}
                        rows={12}
                        className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md font-mono text-sm"
                        id={`body-${email.id}`}
                      />
                    ) : (
                      <div className="mt-2 p-4 bg-gray-50 rounded-md">
                        <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">{email.body}</pre>
                      </div>
                    )}
                  </div>

                  {/* AI Reasoning */}
                  <details className="mb-4">
                    <summary className="text-xs font-semibold text-gray-500 uppercase cursor-pointer hover:text-gray-700">
                      Why this email? (AI Reasoning)
                    </summary>
                    <ul className="mt-2 space-y-1">
                      {email.reasoning.map((reason, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex gap-2">
                          <span className="text-blue-600">•</span>
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </details>

                  {/* Actions */}
                  <div className="flex gap-2">
                    {editingEmailId === email.id ? (
                      <>
                        <Button
                          size="sm"
                          onClick={() => {
                            const subject = (document.getElementById(`subject-${email.id}`) as HTMLInputElement).value;
                            const body = (document.getElementById(`body-${email.id}`) as HTMLTextAreaElement).value;
                            updateEmailContent(email.id, subject, body);
                          }}
                          className="gap-2"
                        >
                          <Check className="h-4 w-4" />
                          Save Changes
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingEmailId(null)}
                        >
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingEmailId(email.id)}
                          className="gap-2"
                        >
                          <Edit className="h-4 w-4" />
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => updateEmailStatus(email.id, 'Approved')}
                          className="gap-2 bg-green-600 hover:bg-green-700"
                          disabled={email.status === 'Approved' || email.status === 'Edited'}
                        >
                          <Check className="h-4 w-4" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => updateEmailStatus(email.id, 'Rejected')}
                          className="gap-2"
                          disabled={email.status === 'Rejected'}
                        >
                          <X className="h-4 w-4" />
                          Reject
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-2"
                        >
                          <RefreshCw className="h-4 w-4" />
                          Regenerate
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Bottom Action Bar */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-40">
            <div className="container mx-auto max-w-7xl flex items-center justify-between">
              <div className="text-sm text-gray-700">
                <span className="font-semibold text-green-600">{approvedCount} approved</span>
                <span className="mx-2">•</span>
                <span className="font-semibold text-red-600">{statusCounts.rejected} rejected</span>
                <span className="mx-2">•</span>
                <span className="font-semibold text-orange-600">{statusCounts.needsReview} pending</span>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep('selection')}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <Button
                  onClick={() => setShowConfirmation(true)}
                  disabled={approvedCount === 0}
                  className="gap-2"
                >
                  Send Approved Emails ({approvedCount})
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Step 4: Success */}
      {step === 'success' && (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <div className="text-center max-w-2xl">
            <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-12 w-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Campaign Sent Successfully!</h2>
            <p className="text-lg text-gray-600 mb-8">
              {approvedCount} emails have been sent to attorneys
            </p>
            <Card className="text-left mb-8">
              <CardHeader>
                <CardTitle className="text-lg">Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <span className="text-blue-600">•</span>
                    <span className="text-gray-700">Track responses in the Dashboard</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600">•</span>
                    <span className="text-gray-700">We'll notify you when attorneys reply</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600">•</span>
                    <span className="text-gray-700">Follow-ups will be suggested automatically in 7 days</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Button size="lg" onClick={() => window.location.href = '/'}>
              Go to Dashboard
            </Button>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-lg w-full">
            <CardHeader>
              <CardTitle>Ready to Send Campaign?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">
                You're about to send <strong>{approvedCount} personalized emails</strong>
              </p>
              
              <div className="max-h-40 overflow-y-auto mb-4 p-3 bg-gray-50 rounded-md">
                <ul className="text-sm space-y-1">
                  {generatedEmails
                    .filter(e => e.status === 'Approved' || e.status === 'Edited')
                    .map(e => (
                      <li key={e.id} className="text-gray-700">• {e.attorneyName}</li>
                    ))}
                </ul>
              </div>

              <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md flex gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-yellow-800">
                  <strong>Warning:</strong> Once sent, emails cannot be recalled. Make sure you've reviewed all content carefully.
                </div>
              </div>

              <div className="mb-6">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-1"
                  />
                  <span className="text-sm text-gray-700">
                    I have reviewed all emails and they meet professional standards
                  </span>
                </label>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowConfirmation(false);
                    setAgreedToTerms(false);
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSendCampaign}
                  disabled={!agreedToTerms}
                  className="flex-1 gap-2 bg-green-600 hover:bg-green-700"
                >
                  <Send className="h-4 w-4" />
                  Send Campaign
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
