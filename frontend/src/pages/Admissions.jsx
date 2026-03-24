import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Admissions.css'

const GRADES = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5',
    'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10']
const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say']
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const RELIGIONS = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Other']

const INIT = {
    // Student
    firstName: '', lastName: '',
    dob: '', gender: '', bloodGroup: '',
    aadhaar: '', religion: '',
    // Academic
    applyingGrade: '', previousSchool: '',
    previousPercentage: '', academicYear: '',
    // Parent
    fatherName: '', motherName: '',
    parentPhone: '', parentEmail: '',
    parentOccupation: '',
    // Address
    street: '', city: '', state: '', pinCode: '',
    // Extra
    medicalConditions: '',
}

// ─── Validator helpers ───────────────────────────────────────────────────────
const validators = {
    firstName: v => !v.trim() ? 'First name is required'
        : !/^[A-Za-z\s'-]+$/.test(v) ? 'Only letters allowed' : '',
    lastName: v => !v.trim() ? 'Last name is required'
        : !/^[A-Za-z\s'-]+$/.test(v) ? 'Only letters allowed' : '',
    dob: v => {
        if (!v) return 'Date of birth is required'
        const age = Math.floor((Date.now() - new Date(v)) / (365.25 * 24 * 3600 * 1000))
        if (age < 3) return 'Student must be at least 3 years old'
        if (age > 20) return 'Student must be under 20 years old'
        return ''
    },
    gender: v => !v ? 'Please select a gender' : '',
    bloodGroup: v => !v ? 'Please select a blood group' : '',
    aadhaar: v => !v ? 'Aadhaar number is required'
        : !/^\d{12}$/.test(v) ? 'Must be exactly 12 digits' : '',
    religion: () => '',
    applyingGrade: v => !v ? 'Please select a grade' : '',
    previousSchool: v => !v.trim() ? 'Previous school name is required' : '',
    previousPercentage: v => {
        if (!v) return ''
        const n = parseFloat(v)
        if (isNaN(n) || n < 0 || n > 100) return 'Enter a valid percentage (0–100)'
        return ''
    },
    academicYear: v => !v.trim() ? 'Academic year is required'
        : !/^\d{4}-\d{4}$/.test(v) ? 'Format: YYYY-YYYY (e.g. 2024-2025)' : '',
    fatherName: v => !v.trim() ? "Father's name is required"
        : !/^[A-Za-z\s'.]+$/.test(v) ? 'Only letters allowed' : '',
    motherName: v => !v.trim() ? "Mother's name is required"
        : !/^[A-Za-z\s'.]+$/.test(v) ? 'Only letters allowed' : '',
    parentPhone: v => !v ? 'Phone number is required'
        : !/^[6-9]\d{9}$/.test(v) ? 'Enter valid 10-digit Indian mobile number' : '',
    parentEmail: v => !v ? 'Email is required'
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Enter a valid email address' : '',
    parentOccupation: () => '',
    street: v => !v.trim() ? 'Street address is required' : '',
    city: v => !v.trim() ? 'City is required'
        : !/^[A-Za-z\s]+$/.test(v) ? 'Only letters allowed' : '',
    state: v => !v.trim() ? 'State is required'
        : !/^[A-Za-z\s]+$/.test(v) ? 'Only letters allowed' : '',
    pinCode: v => !v ? 'PIN code is required'
        : !/^\d{6}$/.test(v) ? 'Must be exactly 6 digits' : '',
    medicalConditions: () => '',
}

function validateAll(form) {
    const errs = {}
    Object.keys(validators).forEach(k => {
        const msg = validators[k](form[k] || '')
        if (msg) errs[k] = msg
    })
    return errs
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({ icon, title, children }) {
    return (
        <div className="adm-section">
            <div className="adm-section-header">
                <span className="adm-section-icon">{icon}</span>
                <h2 className="adm-section-title">{title}</h2>
            </div>
            <div className="adm-section-body">{children}</div>
        </div>
    )
}

// ─── Field component ──────────────────────────────────────────────────────────
function Field({ label, required, error, children }) {
    return (
        <div className={`adm-field ${error ? 'adm-field--error' : ''}`}>
            <label className="adm-label">
                {label}{required && <span className="adm-required">*</span>}
            </label>
            {children}
            {error && <span className="adm-error-msg">⚠ {error}</span>}
        </div>
    )
}

// ─── Main page ────────────────────────────────────────────────────────────────
function Admissions() {
    const navigate = useNavigate()
    const [form, setForm] = useState(INIT)
    const [errors, setErrors] = useState({})
    const [touched, setTouched] = useState({})
    const [submitted, setSubmitted] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState('')

    const set = (k, v) => {
        setForm(f => ({ ...f, [k]: v }))
        if (touched[k]) {
            setErrors(e => ({ ...e, [k]: validators[k]?.(v) || '' }))
        }
    }

    const blur = (k) => {
        setTouched(t => ({ ...t, [k]: true }))
        setErrors(e => ({ ...e, [k]: validators[k]?.(form[k]) || '' }))
    }

    const inputProps = (k, extra = {}) => ({
        value: form[k],
        onChange: e => set(k, e.target.value),
        onBlur: () => blur(k),
        className: `adm-input ${errors[k] ? 'adm-input--err' : ''}`,
        ...extra,
    })

    const selectProps = (k) => ({
        value: form[k],
        onChange: e => set(k, e.target.value),
        onBlur: () => blur(k),
        className: `adm-select ${errors[k] ? 'adm-input--err' : ''}`,
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSubmitError('')
        const allTouched = Object.keys(validators).reduce((a, k) => ({ ...a, [k]: true }), {})
        setTouched(allTouched)
        const errs = validateAll(form)
        setErrors(errs)
        if (Object.values(errs).some(Boolean)) {
            const firstErr = document.querySelector('.adm-field--error')
            firstErr?.scrollIntoView({ behavior: 'smooth', block: 'center' })
            return
        }
        
        setSubmitting(true)
        try {
            const res = await fetch('http://localhost:5000/api/admissions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            if (!res.ok) throw new Error('Failed to submit application');
            setSubmitted(true)
        } catch (err) {
            console.error('Submit Error:', err)
            setSubmitError(err.message || 'Error submitting application')
        } finally {
            setSubmitting(false)
        }
    }

    if (submitted) {
        return (
            <div className="adm-page">
                <div className="adm-success">
                    <div className="adm-success-icon">🎉</div>
                    <h1 className="adm-success-title">Application Submitted!</h1>
                    <p className="adm-success-sub">
                        Thank you, <strong>{form.firstName} {form.lastName}</strong>!<br />
                        Your admission application for <strong>{form.applyingGrade}</strong> has been received.<br />
                        We'll contact you at <strong>{form.parentEmail}</strong> or <strong>{form.parentPhone}</strong>.
                    </p>
                    <div className="adm-success-actions">
                        <button className="adm-btn adm-btn--primary" onClick={() => { setForm(INIT); setErrors({}); setTouched({}); setSubmitted(false) }}>
                            Submit Another Application
                        </button>
                        <button className="adm-btn adm-btn--ghost" onClick={() => navigate('/')}>
                            🏠 Back to Dashboard
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="adm-page">
            {/* Page header */}
            <div className="adm-page-header">
                <button className="adm-back-btn" onClick={() => navigate(-1)}>← Back</button>
                <div>
                    <h1 className="adm-page-title">Student Admission Form</h1>
                    <p className="adm-page-sub">Fill in all required fields to enroll your child. Fields marked <span className="adm-required">*</span> are mandatory.</p>
                </div>
            </div>

            <form className="adm-form" onSubmit={handleSubmit} noValidate>

                {/* ── 1. Student Information ── */}
                <Section icon="👤" title="Student Information">
                    <div className="adm-grid adm-grid--2">
                        <Field label="First Name" required error={touched.firstName && errors.firstName}>
                            <input {...inputProps('firstName')} placeholder="e.g. Arjun" maxLength={50} />
                        </Field>
                        <Field label="Last Name" required error={touched.lastName && errors.lastName}>
                            <input {...inputProps('lastName')} placeholder="e.g. Sharma" maxLength={50} />
                        </Field>
                    </div>
                    <div className="adm-grid adm-grid--3">
                        <Field label="Date of Birth" required error={touched.dob && errors.dob}>
                            <input {...inputProps('dob')} type="date" max={new Date().toISOString().split('T')[0]} />
                        </Field>
                        <Field label="Gender" required error={touched.gender && errors.gender}>
                            <select {...selectProps('gender')}>
                                <option value="">Select gender</option>
                                {GENDERS.map(g => <option key={g}>{g}</option>)}
                            </select>
                        </Field>
                        <Field label="Blood Group" required error={touched.bloodGroup && errors.bloodGroup}>
                            <select {...selectProps('bloodGroup')}>
                                <option value="">Select blood group</option>
                                {BLOOD_GROUPS.map(b => <option key={b}>{b}</option>)}
                            </select>
                        </Field>
                    </div>
                    <div className="adm-grid adm-grid--2">
                        <Field label="Aadhaar Number" required error={touched.aadhaar && errors.aadhaar}>
                            <input {...inputProps('aadhaar')} placeholder="12-digit Aadhaar" maxLength={12} inputMode="numeric" />
                        </Field>
                        <Field label="Religion" error={touched.religion && errors.religion}>
                            <select {...selectProps('religion')}>
                                <option value="">Select (optional)</option>
                                {RELIGIONS.map(r => <option key={r}>{r}</option>)}
                            </select>
                        </Field>
                    </div>
                </Section>

                {/* ── 2. Academic Information ── */}
                <Section icon="🎓" title="Academic Information">
                    <div className="adm-grid adm-grid--2">
                        <Field label="Applying for Grade" required error={touched.applyingGrade && errors.applyingGrade}>
                            <select {...selectProps('applyingGrade')}>
                                <option value="">Select grade</option>
                                {GRADES.map(g => <option key={g}>{g}</option>)}
                            </select>
                        </Field>
                        <Field label="Academic Year" required error={touched.academicYear && errors.academicYear}>
                            <input {...inputProps('academicYear')} placeholder="e.g. 2025-2026" maxLength={9} />
                        </Field>
                    </div>
                    <div className="adm-grid adm-grid--2">
                        <Field label="Previous School Name" required error={touched.previousSchool && errors.previousSchool}>
                            <input {...inputProps('previousSchool')} placeholder="Name of last school attended" />
                        </Field>
                        <Field label="Previous Year Percentage / Grade" error={touched.previousPercentage && errors.previousPercentage}>
                            <input {...inputProps('previousPercentage')} placeholder="e.g. 87.5 (leave blank if N/A)" inputMode="decimal" />
                        </Field>
                    </div>
                </Section>

                {/* ── 3. Parent / Guardian Information ── */}
                <Section icon="👨‍👩‍👧" title="Parent / Guardian Information">
                    <div className="adm-grid adm-grid--2">
                        <Field label="Father's Full Name" required error={touched.fatherName && errors.fatherName}>
                            <input {...inputProps('fatherName')} placeholder="e.g. Rajesh Sharma" maxLength={80} />
                        </Field>
                        <Field label="Mother's Full Name" required error={touched.motherName && errors.motherName}>
                            <input {...inputProps('motherName')} placeholder="e.g. Priya Sharma" maxLength={80} />
                        </Field>
                    </div>
                    <div className="adm-grid adm-grid--3">
                        <Field label="Parent Phone Number" required error={touched.parentPhone && errors.parentPhone}>
                            <input {...inputProps('parentPhone')} placeholder="10-digit mobile" maxLength={10} inputMode="tel" />
                        </Field>
                        <Field label="Parent Email" required error={touched.parentEmail && errors.parentEmail}>
                            <input {...inputProps('parentEmail')} type="email" placeholder="parent@email.com" />
                        </Field>
                        <Field label="Parent Occupation" error={touched.parentOccupation && errors.parentOccupation}>
                            <input {...inputProps('parentOccupation')} placeholder="e.g. Engineer (optional)" maxLength={60} />
                        </Field>
                    </div>
                </Section>

                {/* ── 4. Address ── */}
                <Section icon="🏠" title="Residential Address">
                    <div className="adm-grid adm-grid--1">
                        <Field label="Street Address" required error={touched.street && errors.street}>
                            <input {...inputProps('street')} placeholder="House/Flat No., Street Name, Area" />
                        </Field>
                    </div>
                    <div className="adm-grid adm-grid--3">
                        <Field label="City" required error={touched.city && errors.city}>
                            <input {...inputProps('city')} placeholder="e.g. Hyderabad" maxLength={50} />
                        </Field>
                        <Field label="State" required error={touched.state && errors.state}>
                            <input {...inputProps('state')} placeholder="e.g. Telangana" maxLength={50} />
                        </Field>
                        <Field label="PIN Code" required error={touched.pinCode && errors.pinCode}>
                            <input {...inputProps('pinCode')} placeholder="6-digit PIN" maxLength={6} inputMode="numeric" />
                        </Field>
                    </div>
                </Section>

                {/* ── 5. Medical / Additional Info ── */}
                <Section icon="🩺" title="Medical & Additional Information">
                    <Field label="Medical Conditions / Allergies (if any)" error={''}>
                        <textarea
                            className="adm-textarea"
                            value={form.medicalConditions}
                            onChange={e => set('medicalConditions', e.target.value)}
                            placeholder="e.g. Asthma, peanut allergy, or 'None'"
                            rows={3}
                        />
                    </Field>
                </Section>

                {/* ── Submit ── */}
                <div className="adm-form-footer">
                    {submitError && <div className="adm-submit-error">❌ {submitError}</div>}
                    <p className="adm-footer-note">
                        By submitting this form you confirm that all information provided is accurate.
                    </p>
                    <div className="adm-footer-actions">
                        <button type="button" className="adm-btn adm-btn--ghost" onClick={() => navigate(-1)} disabled={submitting}>Cancel</button>
                        <button type="submit" className="adm-btn adm-btn--primary" disabled={submitting}>
                            {submitting ? '⏳ Submitting...' : '🎓 Submit Application'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default Admissions
