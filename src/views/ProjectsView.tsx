import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import type { Project } from '../types';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  ArrowRight,
  Calendar,
  Layers,
  Star,
} from 'lucide-react';

interface ProjectsViewProps {
  onOpenWorkspace: (projectId: string) => void;
  onOpenReview: (project: Project) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  onOpenWorkspace,
  onOpenReview,
}) => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await api.getProjects();
      setProjects(res.projects);
    } catch (err) {
      console.error('Failed to load projects:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [user]);

  const isBrand = user?.role === 'brand';
  const filtered = statusFilter === 'all'
    ? projects
    : projects.filter((p) => p.status === statusFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-blue-600" />
            Campaign Project Workspaces
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Collaborative environments with agreed briefs, deliverable submissions, version histories, and revision reviews.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 font-medium rounded-md transition-all cursor-pointer ${
              statusFilter === 'all'
                ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({projects.length})
          </button>
          <button
            onClick={() => setStatusFilter('in_progress')}
            className={`px-3 py-1.5 font-medium rounded-md transition-all cursor-pointer ${
              statusFilter === 'in_progress'
                ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            In Progress
          </button>
          <button
            onClick={() => setStatusFilter('under_review')}
            className={`px-3 py-1.5 font-medium rounded-md transition-all cursor-pointer ${
              statusFilter === 'under_review'
                ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Under Review
          </button>
          <button
            onClick={() => setStatusFilter('completed')}
            className={`px-3 py-1.5 font-medium rounded-md transition-all cursor-pointer ${
              statusFilter === 'completed'
                ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Completed
          </button>
        </div>
      </div>

      {loading ? (
        <div className="p-16 text-center space-y-3">
          <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <div className="text-xs text-slate-500">Loading active projects...</div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-16 text-center bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-3">
          <Briefcase className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-800 text-sm">No Projects in this View</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Projects become active once an invitation or counterproposal agreement is mutually finalized.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((proj) => {
            const approvedCount = proj.deliverables.filter((d) => d.status === 'approved').length;
            const deadlineDate = new Date(proj.agreedTerms.deadline);
            const daysLeft = Math.ceil((deadlineDate.getTime() - Date.now()) / (1000 * 3600 * 24));

            return (
              <div
                key={proj.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        proj.status === 'completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : proj.status === 'under_review'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {proj.status.replace('_', ' ')}
                    </span>
                    <span className="font-extrabold text-sm text-slate-900">
                      ${proj.agreedTerms.budget} {proj.agreedTerms.currency}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-slate-900 mt-2">{proj.title}</h3>

                  <div className="text-xs text-slate-500 flex items-center gap-2 mt-1">
                    <span>
                      {isBrand ? `Creator: ${proj.creatorName}` : `Brand: ${proj.brandName}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {deadlineDate.toLocaleDateString()}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between text-[11px] text-slate-600">
                      <span>Deliverables Progress</span>
                      <span className="font-bold">
                        {approvedCount} of {proj.deliverables.length} Approved
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full transition-all"
                        style={{
                          width: `${(approvedCount / proj.deliverables.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-[11px] text-slate-400">
                    {proj.status === 'completed' ? (
                      <span className="text-emerald-600 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Completed & Locked
                      </span>
                    ) : (
                      <span>{daysLeft > 0 ? `${daysLeft} days to deadline` : 'Deadline passed'}</span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {isBrand && proj.status === 'completed' && !proj.hasReview && (
                      <button
                        onClick={() => onOpenReview(proj)}
                        className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        Leave Review
                      </button>
                    )}

                    <button
                      onClick={() => onOpenWorkspace(proj.id)}
                      className="px-4 py-1.5 bg-slate-900 hover:bg-blue-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      Open Workspace
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
