import { useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import TEACHER_DATA from '../data/teacherData'
import './QuizSetup.css'

function getTeacher(grade, subject) {
    const matches = []
    TEACHER_DATA.forEach(({ name, assignments }) => {
        assignments.forEach(({ subject: sub, grades }) => {
            if (sub === subject && grades.includes(grade)) matches.push(name)
        })
    })
    return matches
}

function QuizSetup() {
    const { grade, subject, chapter } = useParams()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('upload')

    // ── File state ──────────────────────────────────────────
    const [uploadedFiles, setUploadedFiles] = useState([])
    const [previewFile, setPreviewFile] = useState(null) // { name, url, type }
    const [isFullscreen, setIsFullscreen] = useState(false)
    const modalBoxRef = useRef(null)
    const fileInputRef = useRef(null)
    const folderInputRef = useRef(null)

    // ── Fullscreen toggle ────────────────────────────────────
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            modalBoxRef.current?.requestFullscreen()
            setIsFullscreen(true)
        } else {
            document.exitFullscreen()
            setIsFullscreen(false)
        }
    }

    // ── Quiz state ──────────────────────────────────────────
    const [questions, setQuestions] = useState([
        { id: 1, question: '', options: ['', '', '', ''], correctOption: 0 },
    ])

    // ─── File Handlers ──────────────────────────────────────
    const addFiles = (newFiles) => {
        const withUrls = newFiles.map((f) => ({
            file: f,
            name: f.name,
            size: f.size,
            type: f.type,
            url: URL.createObjectURL(f),
        }))
        setUploadedFiles((prev) => [...prev, ...withUrls])
    }

    const handleFileChange = (e) => addFiles(Array.from(e.target.files))
    const handleFolderChange = (e) => addFiles(Array.from(e.target.files))
    const handleDrop = (e) => {
        e.preventDefault()
        addFiles(Array.from(e.dataTransfer.files))
    }

    const removeFile = (idx) => {
        setUploadedFiles((prev) => {
            URL.revokeObjectURL(prev[idx].url)
            return prev.filter((_, i) => i !== idx)
        })
    }

    const handleView = (fileObj) => setPreviewFile(fileObj)
    const closePreview = () => setPreviewFile(null)

    const handleDownload = (fileObj) => {
        const a = document.createElement('a')
        a.href = fileObj.url
        a.download = fileObj.name
        a.click()
    }

    // ─── Quiz Handlers ──────────────────────────────────────
    const addQuestion = () =>
        setQuestions((prev) => [
            ...prev,
            { id: Date.now(), question: '', options: ['', '', '', ''], correctOption: 0 },
        ])

    const removeQuestion = (id) =>
        setQuestions((prev) => prev.filter((q) => q.id !== id))

    const updateQuestion = (id, field, value) =>
        setQuestions((prev) =>
            prev.map((q) => (q.id === id ? { ...q, [field]: value } : q))
        )

    const updateOption = (qId, optIdx, value) =>
        setQuestions((prev) =>
            prev.map((q) =>
                q.id === qId
                    ? { ...q, options: q.options.map((o, i) => (i === optIdx ? value : o)) }
                    : q
            )
        )

    const handleSave = () => {
        if (activeTab === 'upload') {
            if (uploadedFiles.length === 0) return alert('Please upload at least one file.')
            alert(`✅ ${uploadedFiles.length} file(s) saved for ${grade} – ${subject}!`)
        } else {
            const incomplete = questions.find((q) => !q.question.trim())
            if (incomplete) return alert('Please fill in all question fields.')
            alert(`✅ ${questions.length} question(s) saved for ${grade} – ${subject}!`)
        }
    }

    const isImage = (type = '') => type.startsWith('image/')
    const isPDF = (type = '') => type === 'application/pdf'

    return (
        <div className="qs-page">
            {/* Header */}
            <div className="qs-header">
                <button className="back-btn" onClick={() => navigate(`/chapters/${encodeURIComponent(grade)}/${encodeURIComponent(subject)}`)}>
                    ← Back to Chapters
                </button>
                <div className="qs-title">
                    <div className="qs-badges">
                        <span className="qs-badge">{grade}</span>
                        <span className="qs-badge">{subject}</span>
                    </div>
                    <h1>{chapter}</h1>
                    <p>Upload materials, view or download files, or create quiz questions for this chapter</p>
                    {getTeacher(grade, subject).length > 0 && (
                        <p className="qs-teacher-name">
                            👩‍🏫 {getTeacher(grade, subject).join(' · ')}
                        </p>
                    )}
                </div>
            </div>

            {/* Top quiz label */}
            <div className="quiz-label-bar top-label">
                <span className="quiz-label-icon">🎯</span>
                <span className="quiz-label-text">{grade} • {subject} • {chapter}</span>
            </div>

            {/* Tabs */}
            <div className="qs-tabs">
                <button
                    className={`tab-btn ${activeTab === 'upload' ? 'active' : ''}`}
                    onClick={() => setActiveTab('upload')}
                >
                    📁 Upload &amp; Manage Files
                </button>
                <button
                    className={`tab-btn ${activeTab === 'create' ? 'active' : ''}`}
                    onClick={() => setActiveTab('create')}
                >
                    ✏️ Create Quiz Questions
                </button>
            </div>

            <div className="qs-content">

                {/* ── UPLOAD TAB ── */}
                {activeTab === 'upload' && (
                    <div className="upload-section">

                        {/* Drop Zone */}
                        <div
                            className="drop-zone"
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current.click()}
                        >
                            <div className="drop-icon">☁️</div>
                            <p className="drop-main">Drag &amp; Drop files here</p>
                            <p className="drop-sub">or click to browse</p>
                        </div>

                        <div className="upload-btns">
                            <button className="upload-action-btn" onClick={() => fileInputRef.current.click()}>
                                📄 Upload Files
                            </button>
                            <button className="upload-action-btn folder-btn" onClick={() => folderInputRef.current.click()}>
                                📂 Upload Folder
                            </button>
                        </div>

                        {/* Hidden inputs */}
                        <input ref={fileInputRef} type="file" multiple
                            accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.xlsx,.pptx,.mp4"
                            style={{ display: 'none' }} onChange={handleFileChange} />
                        <input ref={folderInputRef} type="file" multiple
                            webkitdirectory="true" style={{ display: 'none' }}
                            onChange={handleFolderChange} />

                        {/* File Manager Table */}
                        {uploadedFiles.length > 0 && (
                            <div className="file-manager">
                                <div className="file-manager-header">
                                    <h3>📂 Uploaded Files <span className="file-count">{uploadedFiles.length}</span></h3>
                                </div>
                                <table className="file-table">
                                    <thead>
                                        <tr>
                                            <th>File</th>
                                            <th>Type</th>
                                            <th>Size</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {uploadedFiles.map((f, idx) => (
                                            <tr key={idx}>
                                                <td className="file-name-cell">
                                                    <span className="file-icon-sm">{getFileIcon(f.name)}</span>
                                                    <span className="file-name-label" title={f.name}>{f.name}</span>
                                                </td>
                                                <td className="file-type-cell">
                                                    <span className="type-badge">{getExt(f.name)}</span>
                                                </td>
                                                <td className="file-size-cell">{formatSize(f.size)}</td>
                                                <td className="file-actions-cell">
                                                    <button className="action-btn view-btn" onClick={() => handleView(f)}>
                                                        👁 View
                                                    </button>
                                                    <button className="action-btn download-btn" onClick={() => handleDownload(f)}>
                                                        ⬇ Download
                                                    </button>
                                                    <button className="action-btn delete-btn" onClick={() => removeFile(idx)}>
                                                        🗑 Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {/* ── CREATE QUIZ TAB ── */}
                {activeTab === 'create' && (
                    <div className="create-section">
                        {questions.map((q, qIdx) => (
                            <div key={q.id} className="question-card">
                                <div className="question-card-header">
                                    <span className="q-number">Q{qIdx + 1}</span>
                                    {questions.length > 1 && (
                                        <button className="remove-q-btn" onClick={() => removeQuestion(q.id)}>
                                            🗑 Remove
                                        </button>
                                    )}
                                </div>

                                <textarea
                                    className="question-input"
                                    placeholder="Enter your question here..."
                                    value={q.question}
                                    onChange={(e) => updateQuestion(q.id, 'question', e.target.value)}
                                    rows={2}
                                />

                                <div className="options-grid">
                                    {q.options.map((opt, optIdx) => (
                                        <label key={optIdx} className="option-row">
                                            <input
                                                type="radio"
                                                name={`correct-${q.id}`}
                                                checked={q.correctOption === optIdx}
                                                onChange={() => updateQuestion(q.id, 'correctOption', optIdx)}
                                                className="radio-correct"
                                            />
                                            <span className="option-label">{String.fromCharCode(65 + optIdx)}</span>
                                            <input
                                                type="text"
                                                className="option-input"
                                                placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                                                value={opt}
                                                onChange={(e) => updateOption(q.id, optIdx, e.target.value)}
                                            />
                                        </label>
                                    ))}
                                </div>
                                <p className="correct-hint">
                                    ✅ Correct answer: Option {String.fromCharCode(65 + q.correctOption)}
                                </p>
                            </div>
                        ))}

                        <button className="add-question-btn" onClick={addQuestion}>
                            + Add Question
                        </button>
                    </div>
                )}
            </div>

            {/* Bottom quiz label */}
            <div className="quiz-label-bar bottom-label">
                <span className="quiz-label-icon">📋</span>
                <span className="quiz-label-text">{grade} • {subject} • {chapter}</span>
            </div>

            {/* Footer */}
            <div className="qs-footer">
                <button className="save-btn" onClick={handleSave}>
                    💾 Save &amp; Continue
                </button>
            </div>

            {/* ── FILE PREVIEW MODAL ── */}
            {previewFile && (
                <div className="modal-overlay" onClick={closePreview}>
                    <div className="modal-box" ref={modalBoxRef} onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <span className="modal-title">
                                {getFileIcon(previewFile.name)} {previewFile.name}
                            </span>
                            <div className="modal-header-actions">
                                <button
                                    className="modal-fullscreen-btn"
                                    onClick={toggleFullscreen}
                                    title={isFullscreen ? 'Exit Fullscreen' : 'Open Fullscreen'}
                                >
                                    {isFullscreen ? '⊡' : '⛶'}
                                </button>
                                <button className="modal-close" onClick={closePreview}>✕</button>
                            </div>
                        </div>
                        <div className="modal-body">
                            {isImage(previewFile.type) && (
                                <img src={previewFile.url} alt={previewFile.name} className="preview-img" />
                            )}
                            {isPDF(previewFile.type) && (
                                <iframe
                                    src={previewFile.url}
                                    title={previewFile.name}
                                    className="preview-pdf"
                                />
                            )}
                            {!isImage(previewFile.type) && !isPDF(previewFile.type) && (
                                <div className="preview-unsupported">
                                    <div className="preview-big-icon">{getFileIcon(previewFile.name)}</div>
                                    <p className="preview-filename">{previewFile.name}</p>
                                    <p className="preview-size">{formatSize(previewFile.size)}</p>
                                    <p className="preview-note">Preview not available for this file type.</p>
                                    <button className="download-btn-modal" onClick={() => handleDownload(previewFile)}>
                                        ⬇ Download to View
                                    </button>
                                </div>
                            )}
                        </div>
                        <div className="modal-footer">
                            <button className="modal-download-btn" onClick={() => handleDownload(previewFile)}>
                                ⬇ Download
                            </button>
                            <button className="modal-close-btn" onClick={closePreview}>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

function getFileIcon(name = '') {
    const ext = name.split('.').pop().toLowerCase()
    const map = {
        pdf: '📕', doc: '📝', docx: '📝',
        xls: '📊', xlsx: '📊', ppt: '📊', pptx: '📊',
        txt: '📄', png: '🖼', jpg: '🖼', jpeg: '🖼',
        mp4: '🎬', mp3: '🎵', zip: '🗜',
    }
    return map[ext] || '📄'
}

function getExt(name = '') {
    return name.split('.').pop().toUpperCase()
}

function formatSize(bytes) {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

export default QuizSetup
