import React, { useState, useEffect } from 'react';
import { api } from '../api';
import type { CreatorProfile, PortfolioProject } from '../types';
import {
  Search,
  Filter,
  Star,
  CheckCircle,
  Award,
  Sparkles,
  ArrowUpDown,
  RotateCcw,
  Send,
  Eye,
  SlidersHorizontal,
} from 'lucide-react';

interface DiscoverViewProps {
  onSelectCreator: (creatorId: string) => void;
  onInviteCreator: (creator: CreatorProfile & { avatar: string }) => void;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  onSelectCreator,
  onInviteCreator,
}) => {
  const [creators, setCreators] = useState<
    (CreatorProfile & {
      avatar: string;
      projectsPreview: PortfolioProject[];
      servicesCount: number;
      lowestServicePrice: number;
    })[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [tool, setTool] = useState('all');
  const [availability, setAvailability] = useState('all');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [sortBy, setSortBy] = useState('recommended');

  const fetchCreators = async () => {
    try {
      setLoading(true);
      const res = await api.getCreators({
        search: search.trim() || undefined,
        category: category !== 'all' ? category : undefined,
        tool: tool !== 'all' ? tool : undefined,
        availability: availability !== 'all' ? availability : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        sortBy,
      });
      setCreators(res.creators);
    } catch (err) {
      console.error('Failed to discover creators:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCreators();
  }, [category, tool, availability, sortBy]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCreators();
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('all');
    setTool('all');
    setAvailability('all');
    setMaxPrice('');
    setSortBy('recommended');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Verified AI Creator Network
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Discover Top Commercial AI Creators
          </h1>
          <p className="text-sm text-slate-500 mt-1 max-w-2xl">
            Evaluate vetted artists across Runway Gen-3, Midjourney v6, Kling AI, and ComfyUI for direct-response UGC, 3D product visualization, and high-fashion editorial campaigns.
          </p>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Showing <strong>{creators.length}</strong> active creator profiles
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-3">
        {/* Search Row */}
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by creator name, visual aesthetic, specialized tools (e.g. Runway, Kling, ComfyUI)..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors cursor-pointer shrink-0"
          >
            Search Network
          </button>
        </form>

        {/* Filters Controls Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-slate-100 text-xs">
          {/* Category */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium"
            >
              <option value="all">All Categories</option>
              <option value="Fashion & Luxury">Fashion & Luxury</option>
              <option value="Cosmetics & Beauty">Cosmetics & Beauty</option>
              <option value="Tech & Hardware">Tech & Hardware</option>
              <option value="UGC & Social Ads">UGC & Social Ads</option>
              <option value="Gaming & Esports">Gaming & Esports</option>
            </select>
          </div>

          {/* AI Tools */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              AI Software
            </label>
            <select
              value={tool}
              onChange={(e) => setTool(e.target.value)}
              className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium"
            >
              <option value="all">All Tools</option>
              <option value="Runway Gen-3">Runway Gen-3</option>
              <option value="Midjourney v6">Midjourney v6</option>
              <option value="Kling AI">Kling AI</option>
              <option value="ComfyUI">ComfyUI</option>
              <option value="ElevenLabs">ElevenLabs</option>
            </select>
          </div>

          {/* Availability */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Availability
            </label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium"
            >
              <option value="all">Any Availability</option>
              <option value="available_now">Available Now</option>
              <option value="available_soon">Available Soon (1-2 wks)</option>
            </select>
          </div>

          {/* Max Price */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Max Budget ($)
            </label>
            <input
              type="number"
              placeholder="e.g. 2000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
              onBlur={() => fetchCreators()}
              className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 text-xs"
            />
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium"
            >
              <option value="recommended">Recommended & Pro</option>
              <option value="rating">Highest Rated</option>
              <option value="price_low">Starting Rate: Low to High</option>
              <option value="price_high">Starting Rate: High to Low</option>
              <option value="experience">Years Experience</option>
            </select>
          </div>
        </div>
      </div>

      {/* Creators Grid */}
      {loading ? (
        <div className="p-16 text-center space-y-3">
          <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <div className="text-xs text-slate-500">Querying verified creator database...</div>
        </div>
      ) : creators.length === 0 ? (
        <div className="p-16 text-center bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-3">
          <Filter className="w-8 h-8 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-800 text-sm">No creators found matching criteria</h3>
          <p className="text-xs text-slate-500">Try broadening your search term or adjusting filters.</p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {creators.map((c) => (
            <div
              key={c.userId}
              className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Portfolio Visual Preview Carousel / Collage */}
                <div
                  onClick={() => onSelectCreator(c.userId)}
                  className="aspect-video bg-slate-100 overflow-hidden relative cursor-pointer"
                >
                  {c.projectsPreview.length > 0 ? (
                    <img
                      src={c.projectsPreview[0].coverImage}
                      alt={c.displayName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300 text-xs">
                      Portfolio preview
                    </div>
                  )}

                  {/* Badges Overlay */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    {c.isVerified && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-semibold flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-blue-400" />
                        Verified
                      </span>
                    )}
                    {c.creatorProActive && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/90 backdrop-blur-xs text-slate-950 text-[10px] font-bold flex items-center gap-0.5">
                        <Award className="w-3 h-3" />
                        PRO
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-slate-950/70 text-white text-[10px] font-semibold backdrop-blur-xs">
                    From ${c.lowestServicePrice} {c.preferredBudgetCurrency}
                  </div>
                </div>

                {/* Creator Meta Card */}
                <div className="p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={c.avatar}
                      alt={c.displayName}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h3
                          onClick={() => onSelectCreator(c.userId)}
                          className="font-bold text-sm text-slate-900 hover:text-blue-600 transition-colors cursor-pointer truncate"
                        >
                          {c.displayName}
                        </h3>
                        <div className="flex items-center gap-1 text-xs text-amber-500 font-bold shrink-0">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{c.rating > 0 ? c.rating.toFixed(1) : 'New'}</span>
                        </div>
                      </div>

                      {/* Clean metadata without pill boxes */}
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 truncate mt-0.5">
                        <span>@{c.username}</span>
                        <span aria-hidden="true">·</span>
                        <span>{c.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{c.experienceYears}y exp</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {c.headline}
                  </p>

                  {/* Clean unboxed tool stack */}
                  <div className="pt-2 border-t border-slate-100 flex items-center gap-1 text-[11px] text-slate-500 truncate">
                    <span className="font-semibold text-slate-700">Tools:</span>
                    <span className="truncate">{c.tools.join(', ')}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 pt-0 grid grid-cols-2 gap-2">
                <button
                  onClick={() => onSelectCreator(c.userId)}
                  className="py-2 px-3 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-slate-500" />
                  View Profile
                </button>

                <button
                  onClick={() => onInviteCreator(c)}
                  className="py-2 px-3 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Invite
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
