import { useState, useRef, useCallback, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useChapters } from '../hooks/useChapters'
import { ENGLISH_10_TEXTS } from '../data/english10Texts'
import { TEXTBOOK_LINKS } from '../data/textbookLinks'
import TEACHER_DATA from '../data/teacherData'
import axios from 'axios'
import './ChapterSelect.css'

const API_BASE = 'http://127.0.0.1:5000/api'

// Find the teacher for a given grade + subject
function getTeacher(grade, subject) {
    const matches = []
    TEACHER_DATA.forEach(({ name, assignments }) => {
        assignments.forEach(({ subject: sub, grades }) => {
            if (sub === subject && grades.includes(grade)) matches.push(name)
        })
    })
    return matches
}

const SUBJECT_COLORS = {
    Telugu: { bg: '#fff3e0', border: '#ff9800', icon: '📖', accent: '#e65100' },
    Hindi: { bg: '#fce4ec', border: '#e91e63', icon: '📕', accent: '#880e4f' },
    English: { bg: '#e3f2fd', border: '#1e88e5', icon: '📘', accent: '#0d47a1' },
    EVS: { bg: '#e8f5e9', border: '#43a047', icon: '🌿', accent: '#1b5e20' },
    Maths: { bg: '#f3e5f5', border: '#8e24aa', icon: '🔢', accent: '#4a148c' },
    'N.S': { bg: '#ede7f6', border: '#7b1fa2', icon: '🧬', accent: '#4a148c' },
    'P.S': { bg: '#fbe9e7', border: '#bf360c', icon: '⚗️', accent: '#b71c1c' },
    Science: { bg: '#e8f5e9', border: '#43a047', icon: '🔬', accent: '#1b5e20' },
    Social: { bg: '#fff8e1', border: '#f9a825', icon: '🌍', accent: '#e65100' },
}

// ── Helpers ──────────────────────────────────────────────────────────────────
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
function getExt(name = '') { return name.split('.').pop().toUpperCase() }
function formatSize(bytes) {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

// ── Chapter Panel (inline expanded content) ───────────────────────────────────
function ChapterPanel({ chapterKey, accentColor, grade, subject, chapterName }) {
    const [activeTab, setActiveTab] = useState('read')
    const [lessonContent, setLessonContent] = useState(() => {
        if (grade === 'Grade 10' && subject === 'English') {
            return ENGLISH_10_TEXTS[chapterName] || ''
        }
        return ''
    })
    const [isEditingLesson, setIsEditingLesson] = useState(false)
    const [uploadedFiles, setUploadedFiles] = useState([])
    const [previewFile, setPreviewFile] = useState(null)
    const [isFullscreen, setIsFullscreen] = useState(false)
    const [questions, setQuestions] = useState([
        { id: 1, question: '', options: ['', '', '', ''], correctOption: 0 },
    ])
    const fileInputRef = useRef(null)
    const folderInputRef = useRef(null)
    const modalBoxRef = useRef(null)

    // ── File handlers ──────────────────────────────────────────
    const addFiles = useCallback((newFiles) => {
        const withUrls = newFiles.map((f) => ({
            file: f, name: f.name, size: f.size, type: f.type,
            url: URL.createObjectURL(f),
        }))
        setUploadedFiles((prev) => [...prev, ...withUrls])
    }, [])

    const removeFile = (idx) => {
        setUploadedFiles((prev) => {
            URL.revokeObjectURL(prev[idx].url)
            return prev.filter((_, i) => i !== idx)
        })
    }

    const handleDrop = (e) => { e.preventDefault(); addFiles(Array.from(e.dataTransfer.files)) }

    const handleDownload = (fileObj) => {
        const a = document.createElement('a')
        a.href = fileObj.url; a.download = fileObj.name; a.click()
    }

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            modalBoxRef.current?.requestFullscreen(); setIsFullscreen(true)
        } else {
            document.exitFullscreen(); setIsFullscreen(false)
        }
    }

    // ── Quiz handlers ──────────────────────────────────────────
    const addQuestion = () => setQuestions((prev) => [
        ...prev, { id: Date.now(), question: '', options: ['', '', '', ''], correctOption: 0 },
    ])
    const removeQuestion = (id) => setQuestions((prev) => prev.filter((q) => q.id !== id))
    const updateQuestion = (id, field, value) =>
        setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, [field]: value } : q)))
    const updateOption = (qId, optIdx, value) =>
        setQuestions((prev) => prev.map((q) =>
            q.id === qId ? { ...q, options: q.options.map((o, i) => (i === optIdx ? value : o)) } : q
        ))

    const handleSave = () => {
        if (activeTab === 'read') {
            setIsEditingLesson(false)
            alert(`✅ Lesson content updated in memory for "${chapterKey}"!`)
        } else if (activeTab === 'upload') {
            if (uploadedFiles.length === 0) return alert('Please upload at least one file.')
            alert(`✅ ${uploadedFiles.length} file(s) saved for "${chapterKey}"!`)
        } else {
            const incomplete = questions.find((q) => !q.question.trim())
            if (incomplete) return alert('Please fill in all question fields.')
            alert(`✅ ${questions.length} question(s) saved for "${chapterKey}"!`)
        }
    }

    return (
        <div className="cp-panel">
            {/* Tabs */}
            <div className="cp-tabs">
                <button
                    className={`cp-tab-btn ${activeTab === 'read' ? 'cp-tab-btn--active' : ''}`}
                    onClick={() => setActiveTab('read')}
                >
                    📖 Read Lesson
                </button>
                <button
                    className={`cp-tab-btn ${activeTab === 'upload' ? 'cp-tab-btn--active' : ''}`}
                    onClick={() => setActiveTab('upload')}
                >
                    📁 Upload &amp; Manage Files
                </button>
                <button
                    className={`cp-tab-btn ${activeTab === 'create' ? 'cp-tab-btn--active' : ''}`}
                    onClick={() => setActiveTab('create')}
                >
                    ✏️ Create Quiz Questions
                </button>
            </div>

            {/* ── READ LESSON TAB ── */}
            {activeTab === 'read' && (
                <div className="cp-read-section">
                    {isEditingLesson ? (
                        <div className="cp-edit-lesson">
                            <textarea
                                className="cp-lesson-textarea"
                                placeholder="Paste or type the textbook chapter content here..."
                                value={lessonContent}
                                onChange={(e) => setLessonContent(e.target.value)}
                                autoFocus
                            />
                        </div>
                    ) : lessonContent.trim() ? (
                        <div className="cp-view-lesson">
                            <div className="cp-lesson-toolbar">
                                <button className="cp-edit-lesson-btn" onClick={() => setIsEditingLesson(true)}>
                                    ✏️ Edit Content
                                </button>
                            </div>
                            <div className="cp-lesson-text">
                                {lessonContent.split('\n').map((para, i) => (
                                    <p key={i}>{para}</p>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="cp-tips-card">
                            <div className="cp-tips-header">
                                <span className="cp-tips-icon">💡</span>
                                <h3 className="cp-tips-title">10 Learning Tips for This Lesson</h3>
                            </div>
                            <ol className="cp-tips-list">
                                <li>Know <strong>why</strong> the topic matters.</li>
                                <li>Note the author/inventor and <strong>discovery time</strong>.</li>
                                <li><strong>Define</strong> what the topic is about.</li>
                                <li>Spot <strong>real-world applications</strong>.</li>
                                <li><strong>Explore keywords</strong> and core ideas.</li>
                                <li>Capture a <strong>summary</strong> of the topic.</li>
                                <li><strong>Write your own student notes</strong>.</li>
                                <li>Prepare detailed notes for <strong>deeper understanding</strong>.</li>
                                <li>Explain where/<strong>how to apply</strong> the topic.</li>
                                <li>Set a <strong>time plan</strong> to finish learning.</li>
                                <li>Get <strong>teacher feedback</strong> and appreciation.</li>
                                <li>Do periodic reviews to <strong>reinforce learning</strong>.</li>
                                <li>Track progress with <strong>exams and reports</strong>.</li>
                                <li>Track <strong>examination Performance</strong>.</li>
                            </ol>
                            <button className="cp-add-lesson-btn" onClick={() => setIsEditingLesson(true)}>
                                ✏️ Add Lesson Content
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* ── UPLOAD TAB ── */}
            {activeTab === 'upload' && (
                <div className="cp-upload-section">
                    <div
                        className="cp-drop-zone"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current.click()}
                    >
                        <div className="cp-drop-icon">☁️</div>
                        <p className="cp-drop-main">Drag &amp; Drop files here</p>
                        <p className="cp-drop-sub">or click to browse</p>
                    </div>
                    <div className="cp-upload-btns">
                        <button className="cp-upload-action-btn" onClick={() => fileInputRef.current.click()}>
                            📄 Upload Files
                        </button>
                        <button className="cp-upload-action-btn cp-folder-btn" onClick={() => folderInputRef.current.click()}>
                            📂 Upload Folder
                        </button>
                    </div>
                    <input ref={fileInputRef} type="file" multiple
                        accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,.xlsx,.pptx,.mp4"
                        style={{ display: 'none' }} onChange={(e) => addFiles(Array.from(e.target.files))} />
                    <input ref={folderInputRef} type="file" multiple
                        webkitdirectory="true" style={{ display: 'none' }}
                        onChange={(e) => addFiles(Array.from(e.target.files))} />

                    {uploadedFiles.length > 0 && (
                        <div className="cp-file-manager">
                            <div className="cp-file-manager-header">
                                <h3>📂 Uploaded Files <span className="cp-file-count">{uploadedFiles.length}</span></h3>
                            </div>
                            <table className="cp-file-table">
                                <thead>
                                    <tr>
                                        <th>File</th><th>Type</th><th>Size</th><th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {uploadedFiles.map((f, idx) => (
                                        <tr key={idx}>
                                            <td className="cp-file-name-cell">
                                                <span className="cp-file-icon-sm">{getFileIcon(f.name)}</span>
                                                <span className="cp-file-name-label" title={f.name}>{f.name}</span>
                                            </td>
                                            <td><span className="cp-type-badge">{getExt(f.name)}</span></td>
                                            <td className="cp-file-size-cell">{formatSize(f.size)}</td>
                                            <td className="cp-file-actions-cell">
                                                <button className="cp-action-btn cp-view-btn" onClick={() => setPreviewFile(f)}>👁 View</button>
                                                <button className="cp-action-btn cp-download-btn" onClick={() => handleDownload(f)}>⬇ Download</button>
                                                <button className="cp-action-btn cp-delete-btn" onClick={() => removeFile(idx)}>🗑 Delete</button>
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
                <div className="cp-create-section">
                    {questions.map((q, qIdx) => (
                        <div key={q.id} className="cp-question-card">
                            <div className="cp-question-card-header">
                                <span className="cp-q-number">Q{qIdx + 1}</span>
                                {questions.length > 1 && (
                                    <button className="cp-remove-q-btn" onClick={() => removeQuestion(q.id)}>🗑 Remove</button>
                                )}
                            </div>
                            <textarea
                                className="cp-question-input"
                                placeholder="Enter your question here..."
                                value={q.question}
                                onChange={(e) => updateQuestion(q.id, 'question', e.target.value)}
                                rows={2}
                            />
                            <div className="cp-options-grid">
                                {q.options.map((opt, optIdx) => (
                                    <label key={optIdx} className="cp-option-row">
                                        <input
                                            type="radio"
                                            name={`correct-${q.id}`}
                                            checked={q.correctOption === optIdx}
                                            onChange={() => updateQuestion(q.id, 'correctOption', optIdx)}
                                            className="cp-radio-correct"
                                        />
                                        <span className="cp-option-label">{String.fromCharCode(65 + optIdx)}</span>
                                        <input
                                            type="text"
                                            className="cp-option-input"
                                            placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                                            value={opt}
                                            onChange={(e) => updateOption(q.id, optIdx, e.target.value)}
                                        />
                                    </label>
                                ))}
                            </div>
                            <p className="cp-correct-hint">✅ Correct answer: Option {String.fromCharCode(65 + q.correctOption)}</p>
                        </div>
                    ))}
                    <button className="cp-add-question-btn" onClick={addQuestion}>+ Add Question</button>
                </div>
            )}

            {/* Save */}
            <div className="cp-panel-footer">
                <button className="cp-save-btn" onClick={handleSave} style={{ '--accent': accentColor }}>
                    💾 Save &amp; Continue
                </button>
            </div>

            {/* File Preview Modal */}
            {previewFile && (
                <div className="modal-overlay" onClick={() => setPreviewFile(null)}>
                    <div className="modal-box" ref={modalBoxRef} onClick={(e) => e.stopPropagation()}>
                        <div className="cp-modal-header">
                            <span className="modal-title">{getFileIcon(previewFile.name)} {previewFile.name}</span>
                            <div className="cp-modal-header-actions">
                                <button className="cp-modal-fullscreen-btn" onClick={toggleFullscreen} title={isFullscreen ? 'Exit Fullscreen' : 'Open Fullscreen'}>
                                    {isFullscreen ? '⊡' : '⛶'}
                                </button>
                                <button className="modal-close cp-modal-close" onClick={() => setPreviewFile(null)}>✕</button>
                            </div>
                        </div>
                        <div className="cp-modal-body">
                            {previewFile.type.startsWith('image/') && (
                                <img src={previewFile.url} alt={previewFile.name} className="cp-preview-img" />
                            )}
                            {previewFile.type === 'application/pdf' && (
                                <iframe src={previewFile.url} title={previewFile.name} className="cp-preview-pdf" />
                            )}
                            {!previewFile.type.startsWith('image/') && previewFile.type !== 'application/pdf' && (
                                <div className="cp-preview-unsupported">
                                    <div style={{ fontSize: '3rem' }}>{getFileIcon(previewFile.name)}</div>
                                    <p>{previewFile.name}</p>
                                    <p style={{ color: '#888' }}>Preview not available for this file type.</p>
                                    <button className="cp-action-btn cp-download-btn" onClick={() => handleDownload(previewFile)}>⬇ Download to View</button>
                                </div>
                            )}
                        </div>
                        <div className="cp-modal-footer">
                            <button className="cp-action-btn cp-download-btn" onClick={() => handleDownload(previewFile)}>⬇ Download</button>
                            <button className="modal-btn modal-btn--cancel" onClick={() => setPreviewFile(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

// ── Modal ────────────────────────────────────────────────────────────────────
function ChapterModal({ title, initialValue = '', initialPage = 1, onSave, onCancel }) {
    const [value, setValue] = useState(initialValue)
    const [page, setPage] = useState(initialPage)
    
    const handleSubmit = (e) => { 
        e.preventDefault(); 
        if (value.trim()) onSave({ title: value.trim(), page: parseInt(page, 10) || 1 }) 
    }
    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                <h3 className="modal-title">{title}</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <label style={{ fontSize: '0.9rem', color: '#555', fontWeight: 'bold' }}>Lesson Name</label>
                    <input
                        className="modal-input" type="text" autoFocus
                        placeholder="Enter lesson / chapter name…"
                        value={value} onChange={(e) => setValue(e.target.value)}
                    />
                    <label style={{ fontSize: '0.9rem', color: '#555', fontWeight: 'bold' }}>Starting Page Number in PDF</label>
                    <input
                        className="modal-input" type="number" min="1"
                        placeholder="e.g. 15"
                        value={page} onChange={(e) => setPage(e.target.value)}
                    />
                    <div className="modal-actions" style={{ marginTop: '10px' }}>
                        <button type="button" className="modal-btn modal-btn--cancel" onClick={onCancel}>Cancel</button>
                        <button type="submit" className="modal-btn modal-btn--save" disabled={!value.trim()}>Save</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

function ConfirmModal({ chapterName, onConfirm, onCancel }) {
    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                <h3 className="modal-title">Delete Lesson?</h3>
                <p className="modal-desc">Are you sure you want to delete <strong>"{chapterName?.title || chapterName}"</strong>? This cannot be undone.</p>
                <div className="modal-actions">
                    <button className="modal-btn modal-btn--cancel" onClick={onCancel}>Cancel</button>
                    <button className="modal-btn modal-btn--delete" onClick={onConfirm}>Delete</button>
                </div>
            </div>
        </div>
    )
}

// ── Main Page ────────────────────────────────────────────────────────────────
function ChapterSelect() {
    const { grade, subject } = useParams()
    const navigate = useNavigate()
    const { chapters, addChapter, editChapter, deleteChapter, resetToDefaults } = useChapters(grade, subject)
    const theme = SUBJECT_COLORS[subject] || { bg: '#f0f4f8', border: '#1a73e8', icon: '📚', accent: '#0d47a1' }

    const [modal, setModal] = useState(null)
    const [selectedChapterIdx, setSelectedChapterIdx] = useState(null)
    const [selectedKeywordId, setSelectedKeywordId] = useState(null)
    const hasTextbook = TEXTBOOK_LINKS[grade]?.[subject];
    const [centerView, setCenterView] = useState(hasTextbook ? 'textbook' : 'explanation');

    // Keywords state management
    const activeChapter = chapters[selectedChapterIdx]
    const chapterId = activeChapter?.id
    const [keywords, setKeywords] = useState([])

    useEffect(() => {
        if (!chapterId) {
            setKeywords([])
            setSelectedKeywordId(null)
            return
        }
        
        let defaultKeywords = [];

        // Custom defaults for 10th Grade English
        if (grade === 'Grade 10' && subject === 'English') {
            const english10Keywords = {
                'Attitude is Altitude': [
                    { word: 'Phocomelia', explanation: 'A rare birth defect characterized by severe malformation of the limbs, which Nick Vujicic was born with.' },
                    { word: 'Evangelical', explanation: 'Relating to a Christian group emphasizing the authority of the Bible and personal conversion.' },
                    { word: 'Resilience', explanation: 'The capacity to recover quickly from difficulties; toughness.' }
                ],
                'Every Success Story Is Also a Story of Great Failures': [
                    { word: 'Failure', explanation: 'Lack of success; an essential stepping stone to achieving greatness as seen in the lives of famous figures.' },
                    { word: 'Humiliated', explanation: 'Made someone feel ashamed and foolish by injuring their dignity and pride.' },
                    { word: 'Persistence', explanation: 'Firm or obstinate continuance in a course of action in spite of difficulty or opposition.' }
                ],
                'I Will Do It': [
                    { word: 'Perseverance', explanation: 'Continued effort to do or achieve something despite difficulties, failure, or opposition.' },
                    { word: 'Aspiration', explanation: 'A hope or ambition of achieving something.' },
                    { word: 'IIT', explanation: 'Indian Institutes of Technology, prestigious engineering institutes in India.' }
                ],
                'The Dear Departed - Part I': [
                    { word: 'Bureau', explanation: 'A chest of drawers, often with a writing desk on top.' },
                    { word: 'Mourning', explanation: 'The expression of sorrow for someone\'s death.' },
                    { word: 'Hypocrisy', explanation: 'The practice of claiming to have higher standards or more noble beliefs than is the case.' }
                ],
                'The Dear Departed - Part II': [
                    { word: 'Obituary', explanation: 'A notice of a death, especially in a newspaper, typically including a brief biography of the deceased person.' },
                    { word: 'Asset', explanation: 'Property owned by a person or company, regarded as having value.' },
                    { word: 'Will', explanation: 'A legal document containing instructions as to what should be done with one\'s money and property after one\'s death.' }
                ],
                'The Brave Potter': [
                    { word: 'Courage', explanation: 'The ability to do something that frightens one; bravery.' },
                    { word: 'Mistaken Identity', explanation: 'A situation in which you think a person is someone else.' },
                    { word: 'Irony', explanation: 'A state of affairs or an event that seems deliberately contrary to what one expects and is often wryly amusing as a result.' }
                ],
                'The Journey': [
                    { word: 'Dignity', explanation: 'The state or quality of being worthy of honour or respect.' },
                    { word: 'Laborious', explanation: 'Requiring considerable time and effort.' },
                    { word: 'Realization', explanation: 'The fulfillment or achievement of something desired or anticipated.' }
                ],
                'Another Woman': [
                    { word: 'Oppression', explanation: 'Prolonged cruel or unjust treatment or exercise of authority.' },
                    { word: 'Domestic', explanation: 'Relating to the running of a home or to family relations.' },
                    { word: 'Sacrifice', explanation: 'An act of giving up something valued for the sake of something else regarded as more important or worthy.' }
                ],
                'The Never-Never Nest': [
                    { word: 'Installment', explanation: 'A sum of money due as one of several equal payments for something, spread over an agreed period of time.' },
                    { word: 'Debt', explanation: 'A sum of money that is owed or due.' },
                    { word: 'Consumerism', explanation: 'The preoccupation of society with the acquisition of consumer goods.' }
                ],
                'Rendezvous with Ray': [
                    { word: 'Rendezvous', explanation: 'A meeting at an agreed time and place.' },
                    { word: 'Cinematography', explanation: 'The art of making motion pictures.' },
                    { word: 'Aesthetic', explanation: 'Concerned with beauty or the appreciation of beauty.' }
                ],
                'Maya Bazaar': [
                    { word: 'Epic', explanation: 'A long poem, typically one derived from ancient oral tradition, narrating the deeds and adventures of heroic or legendary figures.' },
                    { word: 'Illusion', explanation: 'An instance of a wrong or misinterpreted perception of a sensory experience.' },
                    { word: 'Masterpiece', explanation: 'A work of outstanding artistry, skill, or workmanship.' }
                ],
                'A Tribute': [
                    { word: 'Homage', explanation: 'Special honour or respect shown publicly.' },
                    { word: 'Legacy', explanation: 'Something left or handed down by a predecessor.' },
                    { word: 'Dedication', explanation: 'The quality of being committed to a task or purpose.' }
                ],
                'The Storeyed House - Part I': [
                    { word: 'Storeyed', explanation: 'Having storeys (levels of a building) of a specified number or kind.' },
                    { word: 'Prejudice', explanation: 'Preconceived opinion that is not based on reason or actual experience.' },
                    { word: 'Status', explanation: 'The relative social, professional, or other standing of someone or something.' }
                ],
                'The Storeyed House - Part II': [
                    { word: 'Conflict', explanation: 'A serious disagreement or argument.' },
                    { word: 'Tradition', explanation: 'The transmission of customs or beliefs from generation to generation.' },
                    { word: 'Resolution', explanation: 'A firm decision to do or not to do something.' }
                ],
                'Abandoned': [
                    { word: 'Compassion', explanation: 'Sympathetic pity and concern for the sufferings or misfortunes of others.' },
                    { word: 'Destitute', explanation: 'Without the basic necessities of life.' },
                    { word: 'Vulnerability', explanation: 'The quality or state of being exposed to the possibility of being attacked or harmed.' }
                ],
                'Environment': [
                    { word: 'Conservation', explanation: 'Prevention of wasteful use of a resource.' },
                    { word: 'Ecology', explanation: 'The branch of biology that deals with the relations of organisms to one another and to their physical surroundings.' },
                    { word: 'Sustainability', explanation: 'The ability to be maintained at a certain rate or level; avoidance of the depletion of natural resources.' }
                ],
                'Or Will the Dreamer Wake?': [
                    { word: 'Extinction', explanation: 'The fact or process of a species, family, or other group of animals or plants becoming extinct.' },
                    { word: 'Habitat', explanation: 'The natural home or environment of an animal, plant, or other organism.' },
                    { word: 'Responsibility', explanation: 'The state or fact of having a duty to deal with something.' }
                ],
                'A Tale of Three Villages': [
                    { word: 'Pollution', explanation: 'The presence in or introduction into the environment of a substance which has harmful or poisonous effects.' },
                    { word: 'Industrialization', explanation: 'The development of industries in a country or region on a wide scale.' },
                    { word: 'Consequence', explanation: 'A result or effect of an action or condition.' }
                ],
                'My Childhood': [
                    { word: 'Secularism', explanation: 'The principle of separation of the state from religious institutions.' },
                    { word: 'Harmony', explanation: 'The state of being in agreement or concord.' },
                    { word: 'Tolerance', explanation: 'The ability or willingness to tolerate the existence of opinions or behaviour that one dislikes or disagrees with.' }
                ],
                'A Plea for India': [
                    { word: 'Unity', explanation: 'The state of being united or joined as a whole.' },
                    { word: 'Diversity', explanation: 'The state of being diverse; variety.' },
                    { word: 'Patriotism', explanation: 'The quality of being patriotic; devotion to and vigorous support for one\'s country.' }
                ],
                'Unity in Diversity in India': [
                    { word: 'Integration', explanation: 'The intermixing of people or groups previously segregated.' },
                    { word: 'Culture', explanation: 'The arts and other manifestations of human intellectual achievement regarded collectively.' },
                    { word: 'Heritage', explanation: 'Property that is or may be inherited; an inheritance.' }
                ],
                'Jamaican Fragment': [
                    { word: 'Prejudice', explanation: 'Preconceived opinion that is not based on reason or actual experience.' },
                    { word: 'Perception', explanation: 'The ability to see, hear, or become aware of something through the senses.' },
                    { word: 'Race', explanation: 'Each of the major divisions of humankind, having distinct physical characteristics.' }
                ],
                'Once upon a Time': [
                    { word: 'Nostalgia', explanation: 'A sentimental longing or wistful affection for the past.' },
                    { word: 'Authenticity', explanation: 'The quality of being real or true.' },
                    { word: 'Artificiality', explanation: 'The quality of being produced by people and not occurring naturally.' }
                ],
                'What Is My Name?': [
                    { word: 'Identity', explanation: 'The fact of being who or what a person or thing is.' },
                    { word: 'Empowerment', explanation: 'Authority or power given to someone to do something.' },
                    { word: 'Self-worth', explanation: 'The sense of one\'s own value or worth as a person.' }
                ]
            };

            if (activeChapter?.title && english10Keywords[activeChapter.title]) {
                defaultKeywords = english10Keywords[activeChapter.title];
            }
        }

        const handleFallback = () => {
            const saved = localStorage.getItem(`keywords_${chapterId}`);
            if (saved) {
                try {
                    const parsed = JSON.parse(saved);
                    parsed.forEach(kw => {
                         axios.post(`${API_BASE}/keywords/${chapterId}`, { word: kw.word, explanation: kw.explanation }).catch(() => {});
                    });
                    localStorage.removeItem(`keywords_${chapterId}`);
                } catch (e) {}
            }
            const fallbackDefs = defaultKeywords.map((k, idx) => ({ ...k, id: Date.now() + idx }));
            setKeywords(fallbackDefs);
        };

        axios.get(`${API_BASE}/keywords/${chapterId}`)
            .then(res => {
                if (res.data.length === 0) {
                    // Try to migrate if DB is empty
                    const saved = localStorage.getItem(`keywords_${chapterId}`);
                    if (saved) {
                        try {
                            const parsed = JSON.parse(saved);
                            if (parsed.length > 0) {
                                Promise.all(parsed.map(k => axios.post(`${API_BASE}/keywords/${chapterId}`, { word: k.word, explanation: k.explanation })))
                                    .then(responses => {
                                        setKeywords(responses.map(r => r.data));
                                        localStorage.removeItem(`keywords_${chapterId}`);
                                    })
                                    .catch(() => handleFallback());
                                return;
                            }
                        } catch (e) {}
                    }

                    // Fallback to default seeding
                    Promise.all(defaultKeywords.map(k => axios.post(`${API_BASE}/keywords/${chapterId}`, k)))
                        .then(responses => {
                            const newKws = responses.map(r => r.data);
                            setKeywords(newKws);
                        })
                        .catch(err => {
                            console.warn('Backend post failed, using local memory fallback:', err);
                            handleFallback();
                        });
                } else {
                    setKeywords(res.data);
                    
                    // Migration Helper: Pushing missing items
                    const saved = localStorage.getItem(`keywords_${chapterId}`);
                    if (saved) {
                        try {
                            const parsed = JSON.parse(saved);
                            parsed.forEach(kw => {
                                if (!res.data.find(k => k.word === kw.word)) {
                                     axios.post(`${API_BASE}/keywords/${chapterId}`, { word: kw.word, explanation: kw.explanation }).catch(() => {});
                                }
                            });
                            localStorage.removeItem(`keywords_${chapterId}`);
                        } catch (e) {}
                    }

                    if (selectedKeywordId && !res.data.find(k => k.id === selectedKeywordId)) {
                        setSelectedKeywordId(null);
                    }
                }
            })
            .catch(err => {
                console.warn('Backend unavailable. Seeding default keywords in memory.', err);
                handleFallback();
            });
        
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [chapterId])

    const updateLocalKeywords = (newKeywords) => {
        setKeywords(newKeywords);
    };

    const addKeyword = async () => {
        const word = prompt("Enter a new keyword:");
        if (word && word.trim() && chapterId) {
            const exp = prompt(`Enter explanation for "${word.trim()}":`) || '';
            const newK = { word: word.trim(), explanation: exp };
            try {
                const res = await axios.post(`${API_BASE}/keywords/${chapterId}`, newK);
                updateLocalKeywords([...keywords, res.data]);
                setSelectedKeywordId(res.data.id);
            } catch (err) {
                console.warn('Backend offline. Saving keyword locally.');
                const fallbackK = { ...newK, id: Date.now() };
                updateLocalKeywords([...keywords, fallbackK]);
                setSelectedKeywordId(fallbackK.id);
            }
        }
    };

    const deleteKeyword = async (id, e) => {
        e.stopPropagation();
        if (window.confirm("Delete this keyword?")) {
            updateLocalKeywords(keywords.filter(k => k.id !== id));
            if (selectedKeywordId === id) setSelectedKeywordId(null);
            try {
                await axios.delete(`${API_BASE}/keywords/${id}`);
            } catch (err) {
                console.warn('Backend offline. Keyword deleted locally.');
            }
        }
    };

    const selectedKeyword = keywords.find(k => k.id === selectedKeywordId);

    const updateExplanation = async (text) => {
        if (!selectedKeywordId) return;
        // Optimistic update
        const updatedKeywords = keywords.map(k => k.id === selectedKeywordId ? { ...k, explanation: text } : k);
        updateLocalKeywords(updatedKeywords);
        try {
             await axios.put(`${API_BASE}/keywords/${selectedKeywordId}`, { explanation: text });
        } catch (err) {
             console.warn('Backend offline. Explanation updated locally.');
        }
    }

    return (
        <div className="cs-page">
            {/* ── Header ──────────────────────────────────────────── */}
            <div className="cs-header">
                <div className="cs-header-nav">
                    <button className="cs-back-btn" onClick={() => navigate(-1)}>← Back</button>
                    <button className="cs-dashboard-btn" onClick={() => navigate('/')}>🏠 Dashboard</button>
                </div>

                {/* Badge bar below nav buttons */}
                <div className="cs-badge-bar">
                    <span className="cs-info-badge cs-info-badge--grade">{grade}</span>
                    <span className="cs-info-badge cs-info-badge--subject">{subject}</span>
                    {getTeacher(grade, subject).length > 0 && (
                        getTeacher(grade, subject).map((t) => (
                            <span key={t} className="cs-info-badge cs-info-badge--teacher">
                                👩‍🏫 {t}
                            </span>
                        ))
                    )}
                </div>

                <div className="cs-title-block">
                    <span className="cs-subject-icon">{theme.icon}</span>
                    <div style={{ flex: 1 }}>
                        <h1 className="cs-subject-title">{subject}</h1>
                        <p className="cs-subtitle">Learn and manage keywords for each lesson</p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                            className="cs-reset-btn"
                            onClick={() => { if (window.confirm('Reset all lessons to defaults?')) resetToDefaults() }}
                            style={{ padding: '0.6rem 1rem', fontSize: '0.85rem' }}
                            title="Reset to default lessons"
                        >
                            ↺ Reset
                        </button>
                    </div>
                </div>
            </div>

            {/* ── Split Content ─────────────────────────────────────────── */}
            <div className="cs-split-content">
                {/* ── LEFT: Lessons ── */}
                <div className="cs-panel cs-panel-left" style={{ '--panel-theme': theme.accent }}>
                    <div className="cs-panel-header">
                        <h2>Lessons</h2>
                        <button className="cs-add-btn-sm" onClick={() => setModal({ type: 'add' })}>+ Add</button>
                    </div>
                    <div className="cs-panel-body">
                        {chapters.length === 0 ? (
                            <div className="cs-placeholder">No lessons yet</div>
                        ) : (
                            <div className="cs-item-list">
                                {chapters.map((ch, idx) => {
                                    const isActive = selectedChapterIdx === idx
                                    return (
                                        <div
                                            key={ch.id || idx}
                                            className={`cs-list-item ${isActive ? 'cs-list-item--active' : ''}`}
                                            onClick={() => setSelectedChapterIdx(idx)}
                                        >
                                            <span className="cs-item-badge">Ch {idx + 1}</span>
                                            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
                                                <span className="cs-item-name">{ch.title || ch}</span>
                                                <span style={{ fontSize: '0.75rem', color: '#777' }}>Starts on page {ch.page || 1}</span>
                                            </div>
                                            <div className="cs-item-actions">
                                                <button
                                                    className="cs-icon-btn cs-icon-btn--edit"
                                                    onClick={(e) => { e.stopPropagation(); setModal({ type: 'edit', idx }) }}
                                                >✏️</button>
                                                <button
                                                    className="cs-icon-btn cs-icon-btn--delete"
                                                    onClick={(e) => { e.stopPropagation(); setModal({ type: 'delete', idx }) }}
                                                >🗑️</button>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* ── CENTER: Explanation / Textbook ── */}
                <div className="cs-panel cs-panel-center" style={{ '--panel-theme': theme.accent, display: 'flex', flexDirection: 'column' }}>
                    <div className="cs-panel-header" style={{ display: 'flex', gap: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: 0 }}>

                        {TEXTBOOK_LINKS[grade]?.[subject] && (
                            <h2 
                                onClick={() => setCenterView('textbook')}
                                style={{ 
                                    cursor: 'pointer', 
                                    borderBottom: centerView === 'textbook' ? `3px solid var(--panel-theme)` : '3px solid transparent',
                                    opacity: centerView === 'textbook' ? 1 : 0.5,
                                    paddingBottom: '0.5rem',
                                    marginBottom: 0,
                                    transition: 'all 0.2s'
                                }}
                            >
                                Textbook
                            </h2>
                        )}
                    </div>
                    <div className="cs-panel-body" style={{ padding: centerView === 'textbook' ? '0' : undefined, display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
                        {centerView === 'textbook' ? (
                            <object 
                                key={`pdf-obj-${subject}-${selectedChapterIdx}`}
                                data={`${TEXTBOOK_LINKS[grade]?.[subject]}${selectedChapterIdx !== null ? `#page=${chapters[selectedChapterIdx]?.page || 1}` : ''}`} 
                                type="application/pdf"
                                style={{ width: '100%', height: '100%', border: 'none', backgroundColor: '#f5f5f5', flex: 1 }}
                            >
                                <iframe 
                                    key={`pdf-ifm-${subject}-${selectedChapterIdx}`}
                                    src={`${TEXTBOOK_LINKS[grade]?.[subject]}${selectedChapterIdx !== null ? `#page=${chapters[selectedChapterIdx]?.page || 1}` : ''}`} 
                                    style={{ width: '100%', height: '100%', border: 'none', backgroundColor: '#f5f5f5', flex: 1 }}
                                    title="Textbook View"
                                >
                                    <p>Your browser does not support PDFs. <a href={TEXTBOOK_LINKS[grade]?.[subject]}>Download the PDF</a>.</p>
                                </iframe>
                            </object>
                        ) : selectedChapterIdx === null ? (
                            <div className="cs-placeholder">
                                <span className="cs-placeholder-icon">👈</span>
                                <p>Select a <strong>Lesson</strong> from the left</p>
                            </div>
                        ) : selectedKeywordId === null ? (
                            <div className="cs-placeholder">
                                <span className="cs-placeholder-icon">👉</span>
                                <p>Select a <strong>Keyword</strong> from the right</p>
                            </div>
                        ) : selectedKeyword ? (
                            <div className="cs-explanation-container">
                                <div className="cs-explanation-title">
                                    <h3>{selectedKeyword.word}</h3>
                                </div>
                                <textarea
                                    className="cs-explanation-editor"
                                    value={selectedKeyword.explanation}
                                    onChange={(e) => updateExplanation(e.target.value)}
                                    placeholder="Write a clear explanation for this keyword here..."
                                />
                            </div>
                        ) : null}
                    </div>
                </div>

                {/* ── RIGHT: Keywords ── */}
                <div className="cs-panel cs-panel-right" style={{ '--panel-theme': theme.accent }}>
                    <div className="cs-panel-header">
                        <h2>Keywords</h2>
                        {selectedChapterIdx !== null && (
                            <button className="cs-add-btn-sm" onClick={addKeyword}>+ Add</button>
                        )}
                    </div>
                    <div className="cs-panel-body">
                        {selectedChapterIdx === null ? (
                            <div className="cs-placeholder">Select a lesson first</div>
                        ) : keywords.length === 0 ? (
                            <div className="cs-placeholder">
                                <span className="cs-placeholder-icon">📝</span>
                                <p>No keywords yet</p>
                                <button className="cs-add-inline-btn" onClick={addKeyword}>Add Keyword</button>
                            </div>
                        ) : (
                            <div className="cs-item-list">
                                {keywords.map((kw) => {
                                    const isActive = selectedKeywordId === kw.id
                                    return (
                                        <div
                                            key={kw.id}
                                            className={`cs-list-item cs-list-item--keyword ${isActive ? 'cs-list-item--active' : ''}`}
                                            onClick={() => setSelectedKeywordId(kw.id)}
                                            style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '0.75rem' }}
                                        >
                                            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                                                <span className="cs-item-name" style={{ fontWeight: 'bold' }}>{kw.word}</span>
                                                <div className="cs-item-actions">
                                                    <button
                                                        className="cs-icon-btn cs-icon-btn--delete"
                                                        onClick={(e) => deleteKeyword(kw.id, e)}
                                                    >🗑️</button>
                                                </div>
                                            </div>
                                            <div style={{ marginTop: '0.4rem', fontSize: '0.85rem', color: isActive ? 'inherit' : '#555', opacity: isActive ? 0.9 : 0.8, lineHeight: '1.3' }}>
                                                {kw.explanation || <i>No explanation provided. Type it in the center panel.</i>}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Modals ──────────────────────────────────────────── */}
            {
                modal?.type === 'add' && (
                    <ChapterModal
                        title="Add New Lesson"
                        onSave={(data) => { addChapter(data.title); editChapter(chapters.length, data); setModal(null) }}
                        onCancel={() => setModal(null)}
                    />
                )
            }
            {
                modal?.type === 'edit' && (
                    <ChapterModal
                        title="Edit Lesson & Page"
                        initialValue={chapters[modal.idx]?.title || chapters[modal.idx]}
                        initialPage={chapters[modal.idx]?.page || 1}
                        onSave={(data) => { editChapter(modal.idx, data); setModal(null) }}
                        onCancel={() => setModal(null)}
                    />
                )
            }
            {
                modal?.type === 'delete' && (
                    <ConfirmModal
                        chapterName={chapters[modal.idx]}
                        onConfirm={() => {
                            if (modal.idx === selectedChapterIdx) {
                                setSelectedChapterIdx(null)
                                setSelectedKeywordId(null)
                            }
                            deleteChapter(modal.idx);
                            setModal(null)
                        }}
                        onCancel={() => setModal(null)}
                    />
                )
            }
        </div>
    )
}

export default ChapterSelect
