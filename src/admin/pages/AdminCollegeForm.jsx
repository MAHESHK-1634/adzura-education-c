import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ImagePlus,
  MapPin,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { CAMPUS_IMAGE_PRESETS, resolveMediaUrl } from '../../config/media';
import { STATES, STREAMS } from '../../data/courses';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { AdminSelect } from '../components/AdminControls';
import { useAdminData } from '../context/AdminContext';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

function buildSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function AdminCollegeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const { colleges, saveCollege, deleteCollege, uploadCollegeImage } = useAdminData();

  const existing = id ? colleges.find((c) => c.id === id) : null;
  const isEditing = Boolean(existing);

  useDocumentMeta({
    title: isEditing ? `Edit ${existing.name}` : 'Add New College',
    description: 'Manage college profile details in Adzura Admin Portal.',
  });

  const [form, setForm] = useState(() => ({
    name: existing?.name || '',
    slug: existing?.slug || '',
    shortCode: existing?.shortCode || '',
    institutionType: existing?.institutionType || 'Private Higher Education Institution',
    stream: existing?.stream || 'Engineering',
    state: existing?.state || 'Tamil Nadu',
    district: existing?.district || '',
    hasCutoffRange: Boolean(existing?.sampleCutoffRange),
    cutoffMin: existing?.sampleCutoffRange?.min ?? '',
    cutoffMax: existing?.sampleCutoffRange?.max ?? '',
    courses: existing?.courses?.length
      ? existing.courses
      : ['B.E. Computer Science and Engineering'],
    overview: existing?.overview || '',
    highlights: existing?.highlights?.length
      ? existing.highlights
      : ['Structured academic laboratories and library resources'],
    admissionNotes:
      existing?.admissionNotes ||
      'Verify current counselling codes, seat availability, and official notifications before applying.',
    imagePresetKey: existing?.image?.presetKey || 'engineering',
    uploadedImageUrl: existing?.image?.url || '',
    uploadedFileName: existing?.image?.uploadedFileName || '',
    imageAlt: existing?.image?.alt || 'College academic campus building',
  }));

  const [newCourseInput, setNewCourseInput] = useState('');
  const [newHighlightInput, setNewHighlightInput] = useState('');
  const [imageUploading, setImageUploading] = useState(false);
  const [imageError, setImageError] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [slugTouched, setSlugTouched] = useState(Boolean(existing));

  const selectedImageObject = useMemo(() => {
    if (form.uploadedImageUrl) {
      return {
        url: form.uploadedImageUrl,
        uploadedFileName: form.uploadedFileName,
        alt: form.imageAlt.trim() || form.name || 'College campus',
      };
    }
    return {
      presetKey: form.imagePresetKey,
      alt:
        form.imageAlt.trim() ||
        CAMPUS_IMAGE_PRESETS.find((p) => p.key === form.imagePresetKey)?.alt ||
        'College academic campus',
    };
  }, [form]);

  const previewImageUrl = resolveMediaUrl(selectedImageObject);

  const handleImageFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setImageError('Please select a valid JPG, PNG, or WebP image file.');
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setImageError('Image must be 5 MB or smaller.');
      return;
    }

    setImageError('');
    setImageUploading(true);
    try {
      const slugPrefix = form.slug || buildSlug(form.name) || 'college';
      const downloadUrl = await uploadCollegeImage(file, slugPrefix);
      setForm((prev) => ({
        ...prev,
        uploadedImageUrl: downloadUrl,
        uploadedFileName: file.name,
      }));
    } catch (err) {
      setImageError(
        err?.message || 'Unable to upload image to the education folder.'
      );
    } finally {
      setImageUploading(false);
    }
  };

  const handleClearUploadedImage = () => {
    setForm((prev) => ({
      ...prev,
      uploadedImageUrl: '',
      uploadedFileName: '',
    }));
    setImageError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleNameChange = (value) => {
    setForm((prev) => ({
      ...prev,
      name: value,
      slug: slugTouched ? prev.slug : buildSlug(value),
    }));
  };

  const handleAddCourse = () => {
    const trimmed = newCourseInput.trim();
    if (!trimmed) return;
    if (!form.courses.includes(trimmed)) {
      setForm((prev) => ({ ...prev, courses: [...prev.courses, trimmed] }));
    }
    setNewCourseInput('');
  };

  const handleRemoveCourse = (courseToRemove) => {
    setForm((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c !== courseToRemove),
    }));
  };

  const handleAddHighlight = () => {
    const trimmed = newHighlightInput.trim();
    if (!trimmed) return;
    setForm((prev) => ({ ...prev, highlights: [...prev.highlights, trimmed] }));
    setNewHighlightInput('');
  };

  const handleRemoveHighlight = (index) => {
    setForm((prev) => ({
      ...prev,
      highlights: prev.highlights.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.district.trim() || !form.overview.trim()) {
      setError('Institution Name, District, and Campus Overview are required.');
      return;
    }
    if (form.courses.length === 0) {
      setError('Please add at least one course offered.');
      return;
    }

    const computedCutoff =
      form.hasCutoffRange && form.cutoffMin !== '' && form.cutoffMax !== ''
        ? { min: Number(form.cutoffMin), max: Number(form.cutoffMax) }
        : null;

    setSaving(true);
    setError('');
    try {
      await saveCollege({
        ...(existing?.id ? { id: existing.id } : {}),
        slug: form.slug.trim() || buildSlug(form.name),
        name: form.name.trim(),
        shortCode: form.shortCode.trim() || 'INST-NEW',
        stream: form.stream,
        state: form.state,
        district: form.district.trim(),
        location: `${form.district.trim()}, ${form.state}`,
        institutionType: form.institutionType.trim() || 'Higher Education Institution',
        image: selectedImageObject,
        courses: form.courses,
        sampleCutoffRange: computedCutoff,
        overview: form.overview.trim(),
        highlights: form.highlights.length
          ? form.highlights
          : ['Academic overview available upon enquiry'],
        admissionNotes: form.admissionNotes.trim(),
      });
      navigate('/admin/colleges');
    } catch (err) {
      setError(err?.message || 'Unable to save college profile.');
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!existing) return;
    await deleteCollege(existing.id);
    navigate('/admin/colleges');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border">
        <div>
          <Link
            to="/admin/colleges"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-teal hover:text-navy transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Colleges Directory
          </Link>
          <h1 className="mt-2 font-heading text-2xl sm:text-[28px] font-extrabold text-navy">
            {isEditing ? `Edit: ${existing.name}` : 'Add New College Profile'}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate">
            Complete institution details synced live to Explore Colleges and College Details.
          </p>
        </div>

        {isEditing && (
          <div className="shrink-0">
            {confirmDelete ? (
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={() => setConfirmDelete(false)}>
                  Cancel
                </Button>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex min-h-[38px] items-center rounded-lg bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
                >
                  Confirm Delete
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 hover:bg-red-100 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Delete College
              </button>
            )}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 space-y-6">
          {error && (
            <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700">
              {error}
            </div>
          )}

          {/* 1. Identity */}
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-card space-y-4">
            <h2 className="font-heading text-base font-extrabold text-navy border-b border-border pb-3">
              1. Institution Identity &amp; URL
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                  College / Institution Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Chennai Institute of Engineering & Computing"
                  className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border bg-ivory px-3.5 py-2 focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                  URL Slug (/colleges/slug)
                </label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setForm({ ...form, slug: e.target.value });
                  }}
                  placeholder="auto-generated-from-name"
                  className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border bg-ivory px-3.5 py-2 text-xs font-mono text-navy focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                  Reference Short Code
                </label>
                <input
                  type="text"
                  value={form.shortCode}
                  onChange={(e) => setForm({ ...form, shortCode: e.target.value })}
                  placeholder="e.g. ENG-CHN-05"
                  className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border bg-ivory px-3.5 py-2 uppercase focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                  Institution Type Label
                </label>
                <input
                  type="text"
                  value={form.institutionType}
                  onChange={(e) => setForm({ ...form, institutionType: e.target.value })}
                  placeholder="e.g. Private Engineering Institution"
                  className="mt-1.5 w-full min-h-[44px] rounded-xl border border-border bg-ivory px-3.5 py-2 focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                />
              </div>
            </div>
          </section>

          {/* 2. Stream, Location & Cutoff Range */}
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-card space-y-4">
            <h2 className="font-heading text-base font-extrabold text-navy border-b border-border pb-3">
              2. Academic Stream, Location &amp; Cutoff Benchmark
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                  Academic Stream *
                </label>
                <AdminSelect
                  value={form.stream}
                  ariaLabel="Academic Stream"
                  onChange={(e) => setForm({ ...form, stream: e.target.value })}
                >
                  {STREAMS.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </AdminSelect>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                  State *
                </label>
                <AdminSelect
                  value={form.state}
                  ariaLabel="State"
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                >
                  {STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </AdminSelect>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                  District *
                </label>
                <input
                  required
                  type="text"
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  placeholder="e.g. Chennai, Coimbatore"
                  className="w-full min-h-[44px] rounded-xl border border-border bg-ivory px-3.5 py-2 focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-border space-y-3">
              <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-navy">
                <input
                  type="checkbox"
                  checked={form.hasCutoffRange}
                  onChange={(e) => setForm({ ...form, hasCutoffRange: e.target.checked })}
                  className="h-4 w-4 rounded accent-teal"
                />
                <span>Include TNEA Cutoff Range (used for Engineering calculator matching)</span>
              </label>

              {form.hasCutoffRange && (
                <div className="grid grid-cols-2 gap-4 max-w-md text-sm">
                  <div>
                    <label className="block text-xs font-bold text-navy">Min Score (/200)</label>
                    <input
                      type="number"
                      min="0"
                      max="200"
                      value={form.cutoffMin}
                      onChange={(e) => setForm({ ...form, cutoffMin: e.target.value })}
                      placeholder="160"
                      className="mt-1 w-full min-h-[42px] rounded-xl border border-border bg-ivory px-3 py-2 tabular-nums focus:bg-surface focus:border-teal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy">Max Score (/200)</label>
                    <input
                      type="number"
                      min="0"
                      max="200"
                      value={form.cutoffMax}
                      onChange={(e) => setForm({ ...form, cutoffMax: e.target.value })}
                      placeholder="194"
                      className="mt-1 w-full min-h-[42px] rounded-xl border border-border bg-ivory px-3 py-2 tabular-nums focus:bg-surface focus:border-teal focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* 3. Courses Offered Builder */}
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-card space-y-4">
            <h2 className="font-heading text-base font-extrabold text-navy border-b border-border pb-3">
              3. Available Courses ({form.courses.length})
            </h2>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={newCourseInput}
                onChange={(e) => setNewCourseInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCourse();
                  }
                }}
                placeholder="e.g. B.Tech. Artificial Intelligence & Data Science"
                className="flex-1 min-h-[44px] rounded-xl border border-border bg-ivory px-3.5 py-2 text-sm focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
              />
              <Button type="button" variant="outline" size="md" onClick={handleAddCourse}>
                <Plus className="h-4 w-4 text-teal" aria-hidden="true" />
                Add Course
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {form.courses.map((course) => (
                <span
                  key={course}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBE5E7] bg-[#EFF8F8] px-3 py-1.5 text-xs font-semibold text-navy"
                >
                  <BookOpen className="h-3.5 w-3.5 text-teal shrink-0" aria-hidden="true" />
                  <span>{course}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveCourse(course)}
                    aria-label={`Remove ${course}`}
                    className="text-slate hover:text-red-600 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          </section>

          {/* 4. Overview & Highlights */}
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-card space-y-4">
            <h2 className="font-heading text-base font-extrabold text-navy border-b border-border pb-3">
              4. Overview, Highlights &amp; Advisory Notes
            </h2>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Institution Overview *
              </label>
              <textarea
                required
                rows={3}
                value={form.overview}
                onChange={(e) => setForm({ ...form, overview: e.target.value })}
                placeholder="Describe campus environment, course options, and academic focus..."
                className="mt-1.5 w-full rounded-xl border border-border bg-ivory px-3.5 py-2.5 text-sm focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
              />
            </div>

            <div className="space-y-2.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Key Highlights (Bullet Points on Details Page)
              </label>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={newHighlightInput}
                  onChange={(e) => setNewHighlightInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddHighlight();
                    }
                  }}
                  placeholder="Add a campus highlight point..."
                  className="flex-1 min-h-[42px] rounded-xl border border-border bg-ivory px-3.5 py-2 text-sm focus:bg-surface focus:border-teal focus:outline-none"
                />
                <Button type="button" variant="outline" size="sm" onClick={handleAddHighlight}>
                  <Plus className="h-4 w-4 text-teal" aria-hidden="true" />
                  Add Highlight
                </Button>
              </div>

              <ul className="space-y-2">
                {form.highlights.map((item, idx) => (
                  <li
                    key={`${item}-${idx}`}
                    className="flex items-center justify-between gap-3 rounded-xl bg-soft border border-border px-3.5 py-2.5 text-xs sm:text-sm text-navy"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <CheckCircle2 className="h-4 w-4 text-teal shrink-0" aria-hidden="true" />
                      <span className="truncate">{item}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveHighlight(idx)}
                      aria-label="Remove highlight"
                      className="text-slate hover:text-red-600 shrink-0 cursor-pointer"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-navy">
                Admission &amp; Verification Advisory Note
              </label>
              <textarea
                rows={2}
                value={form.admissionNotes}
                onChange={(e) => setForm({ ...form, admissionNotes: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-border bg-ivory px-3.5 py-2.5 text-sm focus:bg-surface focus:border-teal focus:outline-none"
              />
            </div>
          </section>

          {/* 5. Direct Campus Photograph Upload */}
          <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-card space-y-4">
            <h2 className="font-heading text-base font-extrabold text-navy border-b border-border pb-3">
              5. Campus Photograph Upload
            </h2>

            <div className="rounded-2xl border-2 border-dashed border-teal/40 bg-teal-soft/45 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0F1F3D] text-[#F5B942]">
                  <ImagePlus className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold text-navy truncate">
                    {imageUploading
                      ? 'Uploading image...'
                      : form.uploadedFileName
                        ? `Uploaded: ${form.uploadedFileName}`
                        : form.uploadedImageUrl
                          ? 'Custom uploaded campus photo active'
                          : 'Upload Campus Image Directly'}
                  </p>
                  <p className="text-xs text-slate mt-0.5">
                    Accepts JPG, PNG, or WebP images (up to 5 MB) stored in the <code className="font-mono text-teal">education</code> folder.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handleImageFileSelect}
                  disabled={imageUploading}
                  className="hidden"
                  id="college-photo-upload"
                />
                <label
                  htmlFor="college-photo-upload"
                  className={`flex-1 sm:flex-none inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-teal px-4 py-2 text-xs font-bold text-white hover:bg-teal-dark transition-colors cursor-pointer ${
                    imageUploading ? 'opacity-60 pointer-events-none' : ''
                  }`}
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {imageUploading
                      ? 'Uploading...'
                      : form.uploadedImageUrl
                        ? 'Replace Image'
                        : 'Choose Image'}
                  </span>
                </label>

                {form.uploadedImageUrl && (
                  <button
                    type="button"
                    onClick={handleClearUploadedImage}
                    aria-label="Remove uploaded image"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {imageError && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-semibold text-red-700">
                {imageError}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                  Fallback Campus Preset
                </label>
                <AdminSelect
                  value={form.imagePresetKey}
                  ariaLabel="Fallback Campus Preset"
                  onChange={(e) => setForm({ ...form, imagePresetKey: e.target.value })}
                >
                  {CAMPUS_IMAGE_PRESETS.map((p) => (
                    <option key={p.key} value={p.key}>{p.label}</option>
                  ))}
                </AdminSelect>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-navy mb-1.5">
                  Image Description (Alt Text)
                </label>
                <input
                  type="text"
                  value={form.imageAlt}
                  onChange={(e) => setForm({ ...form, imageAlt: e.target.value })}
                  placeholder="Describe the campus photo"
                  className="w-full min-h-[44px] rounded-xl border border-border bg-ivory px-3.5 py-2 focus:bg-surface focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/15"
                />
              </div>
            </div>
          </section>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
            <Button to="/admin/colleges" variant="outline" size="lg" className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={saving || imageUploading}
              className="w-full sm:w-auto"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              {saving
                ? 'Saving...'
                : isEditing
                  ? 'Save College Changes'
                  : 'Create College Listing'}
            </Button>
          </div>
        </div>

        {/* Live Card Preview */}
        <aside className="xl:col-span-4 xl:sticky xl:top-24 space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-teal">
            Customer Card Preview
          </p>

          <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
            <div className="relative aspect-[16/9] bg-navy/10">
              <img
                src={previewImageUrl}
                alt={form.imageAlt || form.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/15 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="rounded-full bg-teal px-3 py-1 text-[11px] font-bold uppercase text-white">
                  {form.stream}
                </span>
              </div>
              <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center gap-1.5 text-xs font-medium text-white">
                <MapPin className="h-3.5 w-3.5 text-[#F5B942] shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {form.district ? `${form.district}, ${form.state}` : form.state}
                </span>
              </div>
            </div>

            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate truncate">
                  {form.institutionType}
                </span>
                {form.hasCutoffRange && form.cutoffMin !== '' && form.cutoffMax !== '' && (
                  <span className="shrink-0 rounded-md bg-soft px-2 py-0.5 text-[11px] font-bold text-navy border border-border tabular-nums">
                    Cutoff: {form.cutoffMin}–{form.cutoffMax}
                  </span>
                )}
              </div>

              <h3 className="font-heading text-lg font-bold text-navy leading-snug">
                {form.name || 'College Name Preview'}
              </h3>

              <p className="text-xs text-slate leading-relaxed line-clamp-3">
                {form.overview || 'Campus overview text will appear here on the Explore Colleges directory card.'}
              </p>

              <div className="pt-2 border-t border-border flex flex-wrap gap-1.5">
                {form.courses.slice(0, 2).map((c) => (
                  <span
                    key={c}
                    className="rounded-lg bg-soft px-2.5 py-1 text-[11px] font-medium text-navy border border-border"
                  >
                    {c}
                  </span>
                ))}
                {form.courses.length > 2 && (
                  <span className="rounded-lg bg-teal-soft px-2.5 py-1 text-[11px] font-semibold text-teal">
                    +{form.courses.length - 2} more
                  </span>
                )}
              </div>
            </div>
          </article>
        </aside>
      </form>
    </div>
  );
}
