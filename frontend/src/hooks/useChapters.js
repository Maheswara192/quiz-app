import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import { getChapters as getStaticChapters } from '../data/chaptersData'

const API_BASE = 'http://127.0.0.1:5000/api'

/**
 * Custom hook that manages chapters for a given grade + subject via MySQL backend.
 * Falls back to auto-migrating static data on first load.
 */
export function useChapters(grade, subject) {
    const [chapters, setChapters] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchChapters = useCallback(async () => {
        setLoading(true)
        try {
            const res = await axios.get(`${API_BASE}/chapters/${grade}/${subject}`)
            
            if (res.data.length === 0) {
                // Migrate static defaults if DB is empty for this subject/grade combination
                const defaults = getStaticChapters(grade, subject)
                if (defaults.length > 0) {
                    const newChaps = []
                    for (const ch of defaults) {
                        const postRes = await axios.post(`${API_BASE}/chapters/${grade}/${subject}`, {
                            title: ch.title,
                            page: ch.page
                        })
                        newChaps.push(postRes.data)
                    }
                    setChapters(newChaps)
                } else {
                    setChapters([])
                }
            } else {
                setChapters(res.data)
            }
        } catch (err) {
            console.error('Error fetching chapters from DB:', err)
            // Fallback gracefully to static if server is unreachable
            setChapters(getStaticChapters(grade, subject))
        } finally {
            setLoading(false)
        }
    }, [grade, subject])

    useEffect(() => {
        fetchChapters()
    }, [fetchChapters])

    const addChapter = useCallback(async (name) => {
        const trimmed = name.trim()
        if (!trimmed) return false
        try {
            const res = await axios.post(`${API_BASE}/chapters/${grade}/${subject}`, {
                title: trimmed,
                page: 1
            })
            setChapters(prev => [...prev, res.data])
            return true
        } catch(err) {
            console.error('Failed to add chapter', err)
            return false
        }
    }, [grade, subject])

    const editChapter = useCallback(async (idx, newObj) => {
        // Need to grab current chapters from state to find the ID. 
        // We use a functional update with access to current state to ensure safety.
        let success = true;
        setChapters((prev) => {
            const chapterToUpdate = prev[idx]
            if (!chapterToUpdate || !chapterToUpdate.id) return prev // Can't update without ID (e.g. offline fallback)

            const payload = typeof newObj === 'string' ? { title: newObj.trim() } : newObj
            
            // Fire API call asynchronously
            axios.put(`${API_BASE}/chapters/${chapterToUpdate.id}`, payload)
                 .catch(err => {
                     console.error('Failed to update chapter', err)
                     success = false;
                     // In a perfect world, we'd revert the optimistic UI on failure
                 });

            // Optimistic return
            return prev.map((c, i) => i === idx ? { ...c, ...payload } : c)
        })
        return success;
    }, [])

    const deleteChapter = useCallback(async (idx) => {
        setChapters(prev => {
            const chapterToDelete = prev[idx]
            if (chapterToDelete && chapterToDelete.id) {
                axios.delete(`${API_BASE}/chapters/${chapterToDelete.id}`)
                     .catch(err => console.error('Failed to delete chapter', err))
            }
            return prev.filter((_, i) => i !== idx)
        })
    }, [])

    const resetToDefaults = useCallback(async () => {
        setLoading(true)
        try {
            for (const ch of chapters) {
                if (ch.id) await axios.delete(`${API_BASE}/chapters/${ch.id}`)
            }
            await fetchChapters()
        } catch (err) {
            console.error('Failed to reset', err)
            setLoading(false)
        }
    }, [chapters, fetchChapters])

    return { chapters, loading, addChapter, editChapter, deleteChapter, resetToDefaults }
}
