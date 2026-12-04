import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createJob, getJobById, updateJob } from '@/features/recruiter/recruiterApi';
import { Button } from '@/components/ui/button';
import { Briefcase, MapPin, DollarSign, List, Tag, AlertCircle, ArrowLeft, Save } from 'lucide-react';

export default function JobForm() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    responsibilities: '',
    department: '',
    jobType: 'Full-time',
    experienceLevel: 'Entry',
    location: {
      city: '',
      state: '',
      country: '',
      isRemote: false
    },
    salaryRange: {
      min: '',
      max: '',
      currency: 'USD'
    },
    numberOfOpenings: 1,
    status: 'draft',
    skillsInput: '',
    requirementsInput: ''
  });

  const [skillsList, setSkillsList] = useState<string[]>([]);
  const [requirementsList, setRequirementsList] = useState<string[]>([]);

  useEffect(() => {
    if (isEdit && id) {
      fetchJob(id);
    }
  }, [id]);

  const fetchJob = async (jobId: string) => {
    try {
      const job = await getJobById(jobId);
      setFormData({
        title: job.title || '',
        description: job.description || '',
        responsibilities: job.responsibilities || '',
        department: job.department || '',
        jobType: job.jobType || 'Full-time',
        experienceLevel: job.experienceLevel || 'Entry',
        location: {
          city: job.location?.city || '',
          state: job.location?.state || '',
          country: job.location?.country || '',
          isRemote: job.location?.isRemote || false
        },
        salaryRange: {
          min: job.salaryRange?.min || '',
          max: job.salaryRange?.max || '',
          currency: job.salaryRange?.currency || 'USD'
        },
        numberOfOpenings: job.numberOfOpenings || 1,
        status: job.status || 'draft',
        skillsInput: '',
        requirementsInput: ''
      });
      setSkillsList(job.skillsRequired || []);
      setRequirementsList(job.requirements || []);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch job details');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (name.startsWith('location.')) {
      const field = name.split('.')[1];
      if (type === 'checkbox') {
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({ ...prev, location: { ...prev.location, [field]: checked } }));
      } else {
        setFormData(prev => ({ ...prev, location: { ...prev.location, [field]: value } }));
      }
    } else if (name.startsWith('salaryRange.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({ ...prev, salaryRange: { ...prev.salaryRange, [field]: value } }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleAddItem = (e: React.KeyboardEvent<HTMLInputElement>, listName: 'skills' | 'requirements') => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const inputField = listName === 'skills' ? 'skillsInput' : 'requirementsInput';
      const val = formData[inputField as keyof typeof formData] as string;
      
      if (val.trim()) {
        if (listName === 'skills' && !skillsList.includes(val.trim())) {
          setSkillsList([...skillsList, val.trim()]);
        } else if (listName === 'requirements' && !requirementsList.includes(val.trim())) {
          setRequirementsList([...requirementsList, val.trim()]);
        }
        setFormData(prev => ({ ...prev, [inputField]: '' }));
      }
    }
  };

  const handleRemoveItem = (index: number, listName: 'skills' | 'requirements') => {
    if (listName === 'skills') {
      setSkillsList(skillsList.filter((_, i) => i !== index));
    } else {
      setRequirementsList(requirementsList.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e: React.FormEvent, isPublish: boolean) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      ...formData,
      status: isPublish ? 'open' : formData.status === 'open' ? 'open' : 'draft',
      skillsRequired: skillsList,
      requirements: requirementsList,
      salaryRange: {
        min: formData.salaryRange.min ? Number(formData.salaryRange.min) : null,
        max: formData.salaryRange.max ? Number(formData.salaryRange.max) : null,
        currency: formData.salaryRange.currency
      }
    };

    try {
      if (isEdit && id) {
        await updateJob(id, payload);
      } else {
        await createJob(payload);
      }
      navigate('/recruiter/jobs');
    } catch (err: any) {
      setError(err.message || 'Failed to save job');
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-slate-500">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/recruiter/jobs')} className="shrink-0">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {isEdit ? 'Edit Job Posting' : 'Create New Job'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Fill in the details to attract the best candidates.</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      <form className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-indigo-500" />
            Basic Information
          </h2>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Job Title *</label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Senior Frontend Engineer"
              className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Department</label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="e.g. Engineering"
                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Number of Openings</label>
              <input
                type="number"
                min="1"
                name="numberOfOpenings"
                value={formData.numberOfOpenings}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Job Type</label>
              <select
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm appearance-none"
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Experience Level</label>
              <select
                name="experienceLevel"
                value={formData.experienceLevel}
                onChange={handleChange}
                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm appearance-none"
              >
                <option value="Entry">Entry Level</option>
                <option value="Mid">Mid Level</option>
                <option value="Senior">Senior</option>
                <option value="Lead">Lead / Manager</option>
              </select>
            </div>
          </div>
        </div>

        {/* Location & Salary */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-indigo-500" />
                Location
              </h2>
              
              <div className="flex items-center gap-2 mb-4">
                <input
                  type="checkbox"
                  id="isRemote"
                  name="location.isRemote"
                  checked={formData.location.isRemote}
                  onChange={handleChange}
                  className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-600"
                />
                <label htmlFor="isRemote" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Fully Remote Position
                </label>
              </div>

              {!formData.location.isRemote && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">City</label>
                    <input
                      type="text"
                      name="location.city"
                      value={formData.location.city}
                      onChange={handleChange}
                      placeholder="e.g. San Francisco"
                      className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">State/Province</label>
                      <input
                        type="text"
                        name="location.state"
                        value={formData.location.state}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Country</label>
                      <input
                        type="text"
                        name="location.country"
                        value={formData.location.country}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-indigo-500" />
                Salary Range (Optional)
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Minimum</label>
                  <input
                    type="number"
                    name="salaryRange.min"
                    value={formData.salaryRange.min}
                    onChange={handleChange}
                    placeholder="e.g. 80000"
                    className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Maximum</label>
                  <input
                    type="number"
                    name="salaryRange.max"
                    value={formData.salaryRange.max}
                    onChange={handleChange}
                    placeholder="e.g. 120000"
                    className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Currency</label>
                <select
                  name="salaryRange.currency"
                  value={formData.salaryRange.currency}
                  onChange={handleChange}
                  className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm appearance-none"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="INR">INR (₹)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Details & Requirements */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <List className="w-5 h-5 text-indigo-500" />
            Job Details
          </h2>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Job Description *</label>
            <textarea
              name="description"
              required
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the role, team, and impact..."
              className="block w-full p-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Responsibilities</label>
            <textarea
              name="responsibilities"
              rows={4}
              value={formData.responsibilities}
              onChange={handleChange}
              placeholder="What will they do day-to-day?"
              className="block w-full p-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Requirements (Press Enter to add)</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                name="requirementsInput"
                value={formData.requirementsInput}
                onChange={handleChange}
                onKeyDown={(e) => handleAddItem(e, 'requirements')}
                placeholder="e.g. 3+ years of React experience"
                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
              />
              <Button type="button" onClick={() => handleAddItem({ key: 'Enter', preventDefault: () => {} } as any, 'requirements')} variant="secondary">Add</Button>
            </div>
            <div className="space-y-2 mt-3">
              {requirementsList.map((req, index) => (
                <div key={index} className="flex items-center justify-between bg-slate-50 dark:bg-slate-800 px-3 py-2 rounded-lg text-sm border border-slate-100 dark:border-slate-700">
                  <span className="text-slate-700 dark:text-slate-300">{req}</span>
                  <button type="button" onClick={() => handleRemoveItem(index, 'requirements')} className="text-red-500 hover:text-red-700">
                    &times;
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Skills for AI */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-start gap-3">
            <Tag className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Required Skills (For AI Matching)</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Add specific skills (e.g. "React", "Node.js", "Python"). Our AI uses these tags to match and score candidates.
              </p>
            </div>
          </div>
          
          <div>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                name="skillsInput"
                value={formData.skillsInput}
                onChange={handleChange}
                onKeyDown={(e) => handleAddItem(e, 'skills')}
                placeholder="Type a skill and press Enter"
                className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 dark:bg-slate-800 dark:text-white sm:text-sm"
              />
              <Button type="button" onClick={() => handleAddItem({ key: 'Enter', preventDefault: () => {} } as any, 'skills')} variant="secondary">Add</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillsList.map((skill, index) => (
                <div key={index} className="flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 px-3 py-1.5 rounded-full text-sm font-medium border border-indigo-100 dark:border-indigo-800">
                  {skill}
                  <button type="button" onClick={() => handleRemoveItem(index, 'skills')} className="hover:text-indigo-900 dark:hover:text-indigo-200 ml-1 font-bold">
                    &times;
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 sticky bottom-6 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800">
          <Button type="button" variant="outline" onClick={() => navigate('/recruiter/jobs')}>
            Cancel
          </Button>
          <Button 
            type="button" 
            variant="secondary"
            disabled={saving} 
            onClick={(e) => handleSubmit(e, false)}
            className="bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          <Button 
            type="button" 
            disabled={saving} 
            onClick={(e) => handleSubmit(e, true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white min-w-[120px]"
          >
            {saving ? 'Publishing...' : (isEdit && formData.status === 'open' ? 'Update Job' : 'Publish Job')}
          </Button>
        </div>
      </form>
    </div>
  );
}
