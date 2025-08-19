import { useState } from 'react'
import { db } from '../firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext.jsx'

export default function PostForm() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return
    setLoading(true)
    try {
      await addDoc(collection(db, 'posts'), {
        title: title.trim(),
        content: content.trim(),
        userId: user.uid,
        author: user.displayName || user.email || '익명',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      })
      setTitle('')
      setContent('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="row" style={{alignItems:'flex-start'}}>
      <input placeholder="제목" value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea placeholder="내용" rows={4} value={content} onChange={e=>setContent(e.target.value)} />
      <button type="submit" disabled={loading}>{loading ? '등록중...' : '글 등록'}</button>
    </form>
  )
}
