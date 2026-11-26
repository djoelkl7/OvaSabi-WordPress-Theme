import React, { useState, useEffect } from 'react';
import {
  X,
  Save,
  RotateCcw,
  User,
  Plus,
  Trash2,
  Zap,
  Briefcase,
  GraduationCap,
  Download,
  Upload,
  FileJson,
  Check,
} from 'lucide-react';
import {
  ProfileData,
  initialProfileData,
  colorThemes,
  SkillItem,
  ExperienceItem,
  EducationItem,
  getSkillLevel,
} from '../../data/profileData';

interface EditProfileModalProps {
  isOpen: boolean;
  profile: ProfileData;
  themeColor: string;
  onClose: () => void;
  onSave: (updated: ProfileData) => void;
  onReset: () => void;
}

type EditorTab = 'general' | 'experience' | 'education' | 'skills' | 'data';

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  profile,
  themeColor,
  onClose,
  onSave,
  onReset,
}) => {
  const [editorTab, setEditorTab] = useState<EditorTab>('general');
  const [jsonError, setJsonError] = useState('');
  const [jsonCopied, setJsonCopied] = useState(false);

  const [formData, setFormData] = useState({
    fullName: profile.fullName,
    roles: profile.roles.join(', '),
    bioLong: profile.bioLong,
    email: profile.email,
    phone: profile.phone,
    location: profile.location,
    age: profile.age,
    residence: profile.residence,
    freelanceStatus: profile.freelanceStatus,
    github: profile.socials.github,
    linkedin: profile.socials.linkedin,
    twitter: profile.socials.twitter,
    dribbble: profile.socials.dribbble,
  });

  const [skillsList, setSkillsList] = useState<SkillItem[]>(
    profile.skills && profile.skills.length > 0
      ? profile.skills
      : [...profile.codingSkills, ...profile.designSkills]
  );

  const [experiencesList, setExperiencesList] = useState<ExperienceItem[]>(profile.experiences);
  const [educationsList, setEducationsList] = useState<EducationItem[]>(profile.educations);

  // Sync editor state whenever modal opens or profile changes (e.g. language toggle)
  useEffect(() => {
    if (isOpen) {
      setFormData({
        fullName: profile.fullName,
        roles: profile.roles.join(', '),
        bioLong: profile.bioLong,
        email: profile.email,
        phone: profile.phone,
        location: profile.location,
        age: profile.age,
        residence: profile.residence,
        freelanceStatus: profile.freelanceStatus,
        github: profile.socials.github,
        linkedin: profile.socials.linkedin,
        twitter: profile.socials.twitter,
        dribbble: profile.socials.dribbble,
      });
      setSkillsList(
        profile.skills && profile.skills.length > 0
          ? profile.skills
          : [...profile.codingSkills, ...profile.designSkills]
      );
      setExperiencesList(profile.experiences);
      setEducationsList(profile.educations);
      setJsonError('');
    }
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const activeColor = colorThemes.find((c) => c.id === themeColor)?.primary || '#10b981';

  const handleSkillChange = (index: number, field: 'name' | 'percentage', value: string | number) => {
    setSkillsList((prev) => {
      const next = [...prev];
      if (field === 'name') {
        next[index] = { ...next[index], name: String(value) };
      } else {
        const num = Math.max(10, Math.min(100, Number(value) || 0));
        next[index] = { ...next[index], percentage: num, level: getSkillLevel(num) };
      }
      return next;
    });
  };

  const handleAddSkill = () => {
    setSkillsList((prev) => [...prev, { name: 'New Skill', percentage: 85, level: 'Advanced' }]);
  };

  const handleRemoveSkill = (index: number) => {
    setSkillsList((prev) => prev.filter((_, i) => i !== index));
  };

  const handleExperienceChange = (
    index: number,
    field: keyof ExperienceItem,
    value: string
  ) => {
    setExperiencesList((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const handleAddExperience = () => {
    setExperiencesList((prev) => [
      {
        id: `exp-${Date.now()}`,
        period: '2024 - Present',
        role: 'Senior Engineer',
        company: 'Company Name · City',
        description: 'Key responsibilities, measurable outcomes, and technical leadership.',
      },
      ...prev,
    ]);
  };

  const handleRemoveExperience = (index: number) => {
    setExperiencesList((prev) => prev.filter((_, i) => i !== index));
  };

  const handleEducationChange = (
    index: number,
    field: keyof EducationItem,
    value: string
  ) => {
    setEducationsList((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const handleAddEducation = () => {
    setEducationsList((prev) => [
      {
        id: `edu-${Date.now()}`,
        period: '2020 - 2024',
        degree: 'Degree / Certification Title',
        institution: 'University or Organization',
        description: 'Focus area, academic honors, or core credentials.',
      },
      ...prev,
    ]);
  };

  const handleRemoveEducation = (index: number) => {
    setEducationsList((prev) => prev.filter((_, i) => i !== index));
  };

  const buildUpdatedProfile = (): ProfileData => {
    const half = Math.ceil(skillsList.length / 2);
    return {
      ...profile,
      fullName: formData.fullName,
      roles: formData.roles
        .split(',')
        .map((r) => r.trim())
        .filter(Boolean),
      bioLong: formData.bioLong,
      email: formData.email,
      phone: formData.phone,
      location: formData.location,
      age: formData.age,
      residence: formData.residence,
      freelanceStatus: formData.freelanceStatus,
      socials: {
        github: formData.github,
        linkedin: formData.linkedin,
        twitter: formData.twitter,
        dribbble: formData.dribbble,
      },
      experiences: experiencesList,
      educations: educationsList,
      skills: skillsList,
      codingSkills: skillsList.slice(0, half),
      designSkills: skillsList.slice(half),
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(buildUpdatedProfile());
    onClose();
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(buildUpdatedProfile(), null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${formData.fullName.replace(/[^a-zA-Z0-9_-]/g, '_')}_Profile.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(buildUpdatedProfile(), null, 2));
    setJsonCopied(true);
    setTimeout(() => setJsonCopied(false), 2000);
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(String(evt.target?.result || ''));
        if (!parsed.fullName || !Array.isArray(parsed.roles)) {
          setJsonError('Invalid profile JSON structure. Missing fullName or roles.');
          return;
        }
        onSave({ ...initialProfileData, ...parsed });
        setJsonError('');
        onClose();
      } catch {
        setJsonError('Unable to parse JSON file. Please verify the file is valid JSON.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetDefaults = () => {
    onReset();
    onClose();
  };

  const tabs: { id: EditorTab; label: string; icon: React.ReactNode }[] = [
    { id: 'general', label: 'Profile', icon: <User className="w-3.5 h-3.5" /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase className="w-3.5 h-3.5" /> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-3.5 h-3.5" /> },
    { id: 'skills', label: 'Skills', icon: <Zap className="w-3.5 h-3.5" /> },
    { id: 'data', label: 'Backup JSON', icon: <FileJson className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-8">
        <button
          onClick={onClose}
          aria-label="Close customizer"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-5 pr-8">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <User className="w-5 h-5 shrink-0" style={{ color: activeColor }} />
            <span>Professional CV & Profile Editor</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Edit profile details, timelines, skills, or export a portable JSON backup.
          </p>
        </div>

        {/* Editor Section Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-x-auto mb-5">
          {tabs.map((t) => {
            const active = editorTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setEditorTab(t.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                style={active ? { borderBottom: `2px solid ${activeColor}` } : {}}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* TAB 1: GENERAL PROFILE */}
          {editorTab === 'general' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Roles (comma separated)
                  </label>
                  <input
                    type="text"
                    value={formData.roles}
                    onChange={(e) => setFormData({ ...formData, roles: e.target.value })}
                    placeholder="Engineer, Designer, Consultant"
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  About Bio
                </label>
                <textarea
                  rows={3}
                  value={formData.bioLong}
                  onChange={(e) => setFormData({ ...formData, bioLong: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Freelance Status
                  </label>
                  <input
                    type="text"
                    value={formData.freelanceStatus}
                    onChange={(e) => setFormData({ ...formData, freelanceStatus: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Age
                  </label>
                  <input
                    type="text"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Residence
                  </label>
                  <input
                    type="text"
                    value={formData.residence}
                    onChange={(e) => setFormData({ ...formData, residence: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={formData.github}
                    onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: EXPERIENCE */}
          {editorTab === 'experience' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Add, reorder, or refine your career timeline roles.
                </p>
                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-90 shrink-0"
                  style={{ backgroundColor: activeColor }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Role</span>
                </button>
              </div>

              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {experiencesList.map((exp, idx) => (
                  <div
                    key={exp.id}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => handleExperienceChange(idx, 'role', e.target.value)}
                        placeholder="Job Title"
                        className="flex-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                      <input
                        type="text"
                        value={exp.period}
                        onChange={(e) => handleExperienceChange(idx, 'period', e.target.value)}
                        placeholder="2023 - Present"
                        className="w-32 px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveExperience(idx)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500"
                        title="Remove role"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => handleExperienceChange(idx, 'company', e.target.value)}
                      placeholder="Company · City"
                      className="w-full px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                    <textarea
                      rows={2}
                      value={exp.description}
                      onChange={(e) => handleExperienceChange(idx, 'description', e.target.value)}
                      placeholder="Achievements & impact..."
                      className="w-full px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white resize-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: EDUCATION */}
          {editorTab === 'education' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Manage degrees, academic credentials, and certifications.
                </p>
                <button
                  type="button"
                  onClick={handleAddEducation}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-90 shrink-0"
                  style={{ backgroundColor: activeColor }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Degree</span>
                </button>
              </div>

              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {educationsList.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => handleEducationChange(idx, 'degree', e.target.value)}
                        placeholder="Degree or Certificate"
                        className="flex-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                      <input
                        type="text"
                        value={edu.period}
                        onChange={(e) => handleEducationChange(idx, 'period', e.target.value)}
                        placeholder="2015 - 2017"
                        className="w-32 px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveEducation(idx)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500"
                        title="Remove education"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => handleEducationChange(idx, 'institution', e.target.value)}
                      placeholder="Institution"
                      className="w-full px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                    <textarea
                      rows={2}
                      value={edu.description}
                      onChange={(e) => handleEducationChange(idx, 'description', e.target.value)}
                      placeholder="Academic summary..."
                      className="w-full px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white resize-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SKILLS */}
          {editorTab === 'skills' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Adjust proficiency sliders (Master 95%+, Expert 90%+, Advanced 80%+, Proficient 70%+).
                </p>
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-90 shrink-0"
                  style={{ backgroundColor: activeColor }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Skill</span>
                </button>
              </div>

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {skillsList.map((skill, index) => {
                  const level = getSkillLevel(skill.percentage);
                  return (
                    <div
                      key={index}
                      className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-800/40 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={skill.name}
                          onChange={(e) => handleSkillChange(index, 'name', e.target.value)}
                          placeholder="Skill Name (e.g. React 19)"
                          className="flex-1 min-w-0 px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
                        />
                        <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 shrink-0">
                          {level}
                        </span>
                        <span className="font-mono tabular-nums text-xs font-bold text-slate-900 dark:text-white w-10 text-right shrink-0">
                          {skill.percentage}%
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(index)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors shrink-0"
                          title="Remove skill"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min={10}
                          max={100}
                          step={1}
                          value={skill.percentage}
                          onChange={(e) => handleSkillChange(index, 'percentage', e.target.value)}
                          className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
                          style={{ accentColor: activeColor }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: BACKUP / IMPORT JSON */}
          {editorTab === 'data' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-3">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                  Portable Profile Backup (JSON)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Download your edited CV data as a structured JSON file to commit to GitHub, share across devices, or restore later.
                </p>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleExportJSON}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-90"
                    style={{ backgroundColor: activeColor }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download JSON</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyJSON}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                  >
                    {jsonCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <FileJson className="w-3.5 h-3.5" />}
                    <span>{jsonCopied ? 'Copied JSON!' : 'Copy JSON'}</span>
                  </button>

                  <label className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Import JSON</span>
                    <input
                      type="file"
                      accept=".json,application/json"
                      onChange={handleImportJSON}
                      className="hidden"
                    />
                  </label>
                </div>

                {jsonError && (
                  <p className="text-xs text-rose-500 font-medium">{jsonError}</p>
                )}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleResetDefaults}
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white rounded-xl shadow-md transition-opacity hover:opacity-90"
                style={{ backgroundColor: activeColor }}
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save All Changes</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
