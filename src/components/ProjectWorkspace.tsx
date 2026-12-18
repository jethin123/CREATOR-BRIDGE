import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import type { Project, ProjectDeliverable, SubmissionVersion } from '../types';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  RotateCcw,
  Upload,
  MessageSquare,
  ShieldCheck,
  Send,
  FileText,
  AlertCircle,
  ExternalLink,
  Award,
  Sparkles,
  Building2,
  Check,
} from 'lucide-react';

interface ProjectWorkspaceProps {
  projectId: string;
  onBack: () => void;
  onReviewRequested?: (project: Project) => void;
}

export const ProjectWorkspace: React.FC<ProjectWorkspaceProps> = ({
  projectId,
  onBack,
  onReviewRequested,
}) => {
  const { user } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Deliverable Submission Modal State
  const [activeDeliverable, setActiveDeliverable] = useState<ProjectDeliverable | null>(null);
  const [submitFileUrl, setSubmitFileUrl] = useState('');
  const [submitFileName, setSubmitFileName] = useState('');
  const [submitNotes, setSubmitNotes] = useState('');
  const [submittingFile, setSubmittingFile] = useState(false);

  // Revision Request Modal State (Brand)
  const [revisionDeliverable, setRevisionDeliverable] = useState<ProjectDeliverable | null>(null);
  const [revisionFeedback, setRevisionFeedback] = useState('');
  const [sendingFeedback, setSendingFeedback] = useState(false);

  // New Work Note / Message
  const [noteMessage, setNoteMessage] = useState('');
  const [sendingNote, setSendingNote] = useState(false);

  const fetchProject = async () => {
    try {
      setLoading(true);
      const res = await api.getProject(projectId);
      setProject(res.project);
    } catch (err: any) {
      setError(err.message || 'Failed to load project details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [projectId]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto p-12 text-center space-y-4">
        <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-sm font-medium text-slate-500">Loading collaborative project workspace...</div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="max-w-3xl mx-auto p-8 text-center space-y-4">
        <div className="text-rose-600 font-semibold">{error || 'Project not found.'}</div>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold cursor-pointer"
        >
          Return to Projects
        </button>
      </div>
    );
  }

  const isBrand = user?.role === 'brand';
  const isCreator = user?.role === 'creator';
  const allApproved = project.deliverables.every((d) => d.status === 'approved');
  const deadlineDate = new Date(project.agreedTerms.deadline);
  const now = new Date();
  const daysRemaining = Math.ceil((deadlineDate.getTime() - now.getTime()) / (1000 * 3600 * 24));

  // Handler: Creator Submits Deliverable
  const handleSubmitDeliverable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDeliverable || !submitFileUrl.trim()) return;

    setSubmittingFile(true);
    try {
      const res = await api.submitDeliverable(project.id, activeDeliverable.id, {
        fileUrl: submitFileUrl.trim(),
        fileName: submitFileName.trim() || `Asset_Deliverable_${Date.now()}`,
        notes: submitNotes.trim(),
      });
      setProject(res.project);
      setActiveDeliverable(null);
      setSubmitFileUrl('');
      setSubmitFileName('');
      setSubmitNotes('');
    } catch (err: any) {
      alert(err.message || 'Failed to submit deliverable.');
    } finally {
      setSubmittingFile(false);
    }
  };

  // Handler: Local file upload helper
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64 = reader.result as string;
        const uploadRes = await api.uploadFile(base64, file.name);
        setSubmitFileUrl(uploadRes.url);
        setSubmitFileName(file.name);
      } catch (err: any) {
        alert(err.message || 'File upload failed.');
      }
    };
    reader.readAsDataURL(file);
  };

  // Handler: Brand Feedback (Approve or Request Revision)
  const handleDeliverableFeedback = async (
    deliverableId: string,
    action: 'approve' | 'request_revision',
    feedbackText?: string
  ) => {
    try {
      const res = await api.reviewDeliverable(project.id, deliverableId, {
        action,
        feedback: feedbackText,
      });
      setProject(res.project);
      setRevisionDeliverable(null);
      setRevisionFeedback('');
    } catch (err: any) {
      alert(err.message || 'Feedback action failed.');
    }
  };

  // Handler: Send Work Note
  const handleSendNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteMessage.trim()) return;

    setSendingNote(true);
    try {
      await api.addProjectNote(project.id, noteMessage.trim());
      setNoteMessage('');
      await fetchProject();
    } catch (err: any) {
      alert(err.message || 'Failed to send note.');
    } finally {
      setSendingNote(false);
    }
  };

  // Handler: Complete Project
  const handleCompleteProject = async () => {
    if (!confirm('Are you sure you want to finalize and mark this project as COMPLETED?')) return;
    try {
      const res = await api.completeProject(project.id);
      setProject(res.project);
      if (onReviewRequested) {
        onReviewRequested(res.project);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to complete project.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6 animate-fade-in">
      {/* Top Navigation & Status Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-lg hover:border-slate-300 transition-all cursor-pointer shadow-2xs"
            aria-label="Back to projects list"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">ID: {project.id}</span>
              <span
                className={`px-2 py-0.5 text-[10px] font-bold rounded-md uppercase tracking-wider ${
                  project.status === 'completed'
                    ? 'bg-emerald-100 text-emerald-800'
                    : project.status === 'under_review'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                {project.status.replace('_', ' ')}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">{project.title}</h1>
          </div>
        </div>

        {/* Project Completion Action for Brand */}
        {isBrand && project.status !== 'completed' && (
          <button
            onClick={handleCompleteProject}
            disabled={!allApproved}
            className={`px-4 py-2 text-xs font-semibold rounded-lg shadow-sm flex items-center gap-2 transition-all cursor-pointer ${
              allApproved
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
            title={
              allApproved
                ? 'All deliverables approved. Click to finalize project!'
                : 'All deliverables must be approved before completing project.'
            }
          >
            <CheckCircle2 className="w-4 h-4" />
            Mark Project Completed
          </button>
        )}

        {project.status === 'completed' && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs font-semibold">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>Project Completed & Archived</span>
          </div>
        )}
      </div>

      {/* Agreed Contract Terms Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-2xs text-xs">
        <div>
          <span className="text-slate-400 font-medium block text-[11px]">Contract Budget</span>
          <span className="text-base font-extrabold text-slate-900">
            ${project.agreedTerms.budget} {project.agreedTerms.currency}
          </span>
        </div>

        <div>
          <span className="text-slate-400 font-medium block text-[11px]">Agreed Deadline</span>
          <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            {new Date(project.agreedTerms.deadline).toLocaleDateString()}
            {project.status !== 'completed' && (
              <span className={`text-[10px] ml-1 font-bold ${daysRemaining < 3 ? 'text-rose-600' : 'text-slate-500'}`}>
                ({daysRemaining > 0 ? `${daysRemaining}d left` : 'Due today'})
              </span>
            )}
          </span>
        </div>

        <div>
          <span className="text-slate-400 font-medium block text-[11px]">Commercial Licensing</span>
          <span className="font-semibold text-slate-800 mt-0.5 block truncate">
            {project.agreedTerms.licensing}
          </span>
        </div>

        <div>
          <span className="text-slate-400 font-medium block text-[11px]">Participants</span>
          <div className="text-slate-700 mt-0.5 flex flex-col gap-0.5 text-[11px]">
            <span>
              Brand: <strong>{project.brandName}</strong>
            </span>
            <span>
              Creator: <strong>{project.creatorName}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Deliverables Tracker & Version History */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              Campaign Deliverables & Submissions ({project.deliverables.length})
            </h2>
            <div className="text-xs text-slate-500">
              {project.deliverables.filter((d) => d.status === 'approved').length} of{' '}
              {project.deliverables.length} Approved
            </div>
          </div>

          <div className="space-y-4">
            {project.deliverables.map((item, index) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs"
              >
                {/* Deliverable Header */}
                <div className="p-4 bg-slate-50/70 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center justify-center">
                        {index + 1}
                      </span>
                      <h3 className="font-bold text-sm text-slate-900">{item.title}</h3>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                          item.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.status === 'revision_requested'
                            ? 'bg-amber-100 text-amber-800'
                            : item.status === 'submitted'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                      <span>Format: {item.format}</span>
                      <span aria-hidden="true">·</span>
                      <span>Qty: {item.quantity}</span>
                      {item.notes && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.notes}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Actions for Deliverable */}
                  <div className="flex items-center gap-2 pt-2 sm:pt-0">
                    {/* Creator Submit button */}
                    {isCreator && project.status !== 'completed' && item.status !== 'approved' && (
                      <button
                        onClick={() => {
                          setActiveDeliverable(item);
                          setSubmitFileName(`${item.title}_v${item.submissions.length + 1}`);
                        }}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        {item.submissions.length === 0 ? 'Submit Asset' : 'Submit Revision'}
                      </button>
                    )}

                    {/* Brand Feedback buttons */}
                    {isBrand &&
                      project.status !== 'completed' &&
                      item.status === 'submitted' &&
                      item.submissions.length > 0 && (
                        <>
                          <button
                            onClick={() => handleDeliverableFeedback(item.id, 'approve')}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Approve
                          </button>
                          <button
                            onClick={() => setRevisionDeliverable(item)}
                            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Request Revision
                          </button>
                        </>
                      )}
                  </div>
                </div>

                {/* Submissions Version History */}
                <div className="p-4 divide-y divide-slate-100">
                  {item.submissions.length === 0 ? (
                    <div className="py-4 text-center text-xs text-slate-400">
                      No files submitted yet for this deliverable.
                    </div>
                  ) : (
                    item.submissions.map((sub) => (
                      <div key={sub.version} className="py-3 first:pt-0 last:pb-0 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800">Version {sub.version}</span>
                            <span className="text-[10px] text-slate-400">
                              Submitted: {new Date(sub.submittedAt).toLocaleDateString()} at{' '}
                              {new Date(sub.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <span
                            className={`font-semibold text-[11px] ${
                              sub.status === 'approved'
                                ? 'text-emerald-600'
                                : sub.status === 'revision_requested'
                                ? 'text-amber-600'
                                : 'text-blue-600'
                            }`}
                          >
                            {sub.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>

                        {/* File preview / link */}
                        <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 truncate">
                            <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                            <span className="font-medium text-slate-700 truncate">{sub.fileName}</span>
                          </div>
                          <a
                            href={sub.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 shrink-0"
                          >
                            Preview Asset
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>

                        {sub.notes && (
                          <div className="text-slate-600 text-xs">
                            <span className="font-medium text-slate-700">Creator Note:</span> {sub.notes}
                          </div>
                        )}

                        {sub.feedback && (
                          <div className="p-2.5 bg-amber-50/70 border border-amber-200 rounded-lg text-xs text-amber-900">
                            <span className="font-bold">Brand Review Feedback:</span> {sub.feedback}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Project Work Notes & Chat Board */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-blue-600" />
            Project Activity & Work Notes
          </h2>

          <div className="bg-white rounded-xl border border-slate-200 shadow-2xs flex flex-col h-[520px]">
            {/* Notes List */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {project.workNotes.length === 0 ? (
                <div className="text-center py-12 text-xs text-slate-400">
                  No messages logged yet. Post an update below.
                </div>
              ) : (
                project.workNotes.map((note) => (
                  <div
                    key={note.id}
                    className={`p-3 rounded-xl border text-xs space-y-1 ${
                      note.authorRole === 'brand'
                        ? 'bg-blue-50/40 border-blue-100 text-slate-800'
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-900 flex items-center gap-1">
                        {note.authorRole === 'brand' ? (
                          <Building2 className="w-3 h-3 text-blue-600" />
                        ) : (
                          <Sparkles className="w-3 h-3 text-violet-600" />
                        )}
                        {note.authorName} ({note.authorRole})
                      </span>
                      <span className="text-slate-400">
                        {new Date(note.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-slate-700 leading-relaxed whitespace-pre-line">{note.message}</p>
                  </div>
                ))
              )}
            </div>

            {/* Note Input */}
            <form onSubmit={handleSendNote} className="p-3 border-t border-slate-100 bg-slate-50/50 flex gap-2">
              <input
                type="text"
                placeholder="Write a message or update..."
                value={noteMessage}
                onChange={(e) => setNoteMessage(e.target.value)}
                disabled={sendingNote || project.status === 'completed'}
                className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                disabled={sendingNote || !noteMessage.trim() || project.status === 'completed'}
                className="p-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-lg transition-colors cursor-pointer"
                title="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* SUBMISSION MODAL (CREATOR) */}
      {activeDeliverable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <h3 className="font-bold text-sm text-slate-900">
                Submit Version {activeDeliverable.submissions.length + 1} of "{activeDeliverable.title}"
              </h3>
              <button
                onClick={() => setActiveDeliverable(null)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmitDeliverable} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Asset URL or File Link *</label>
                <input
                  type="url"
                  required
                  placeholder="https://... (Direct image, video preview, or Google Drive / Frame.io link)"
                  value={submitFileUrl}
                  onChange={(e) => setSubmitFileUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Or Upload Local Image/Video File</label>
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileUpload}
                  className="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Submission Label / File Name</label>
                <input
                  type="text"
                  value={submitFileName}
                  onChange={(e) => setSubmitFileName(e.target.value)}
                  placeholder="e.g. Master_Ad_Vertical_v1.mp4"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Notes for Brand Review</label>
                <textarea
                  rows={3}
                  value={submitNotes}
                  onChange={(e) => setSubmitNotes(e.target.value)}
                  placeholder="Explain aspects updated, rendering tools, or questions for client..."
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setActiveDeliverable(null)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-900 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingFile || !submitFileUrl.trim()}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm disabled:opacity-50 cursor-pointer"
                >
                  {submittingFile ? 'Submitting...' : 'Upload & Submit Version'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REVISION REQUEST MODAL (BRAND) */}
      {revisionDeliverable && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-amber-50/70">
              <h3 className="font-bold text-sm text-slate-900">
                Request Revisions on "{revisionDeliverable.title}"
              </h3>
              <button
                onClick={() => setRevisionDeliverable(null)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                &times;
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <p className="text-slate-600">
                Provide clear, actionable feedback to help <strong>{project.creatorName}</strong> execute the required changes within agreed revision limits.
              </p>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Revision Instructions *</label>
                <textarea
                  rows={4}
                  required
                  value={revisionFeedback}
                  onChange={(e) => setRevisionFeedback(e.target.value)}
                  placeholder="Specify exact adjustments: lighting warmth, typography placement, pacing, aspect ratio adjustments..."
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setRevisionDeliverable(null)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-900 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleDeliverableFeedback(revisionDeliverable.id, 'request_revision', revisionFeedback)}
                  disabled={!revisionFeedback.trim()}
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg shadow-sm disabled:opacity-50 cursor-pointer"
                >
                  Dispatch Revision Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
