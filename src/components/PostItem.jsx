import { useState } from 'react'
import { db } from '../firebase'
import { deleteDoc, doc, serverTimestamp, updateDoc } from 'firebase/firestore'

export default function PostItem({ post, owned }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(post.title)
  const [content, setContent] = useState(post.content)
  const created = post.createdAt?.toDate?.() ?? null
  const updated = post.updatedAt?.toDate?.() ?? null

  const save = async () => {
    await updateDoc(doc(db, 'posts', post.id), {
      title: title.trim(),
      content: content.trim(),
      updatedAt: serverTimestamp()
    })
    setIsEditing(false)
  }

  const remove = async () => {
    if (!confirm('정말 삭제할까요?')) return
    await deleteDoc(doc(db, 'posts', post.id))
  }

  return (
    <div className="card">
      {isEditing ? (
        <div className="row" style={{alignItems:'flex-start'}}>
          <input value={title} onChange={e=>setTitle(e.target.value)} />
          <textarea rows={3} value={content} onChange={e=>setContent(e.target.value)} />
          <div className="row">
            <button onClick={save}>저장</button>
            <button className="secondary" onClick={()=>setIsEditing(false)}>취소</button>
          </div>
        </div>
      ) : (
        <div>
          <div className="post-title">{post.title}</div>
          <div className="post-meta">
            작성자 {post.author} · {created ? created.toLocaleString() : '...'} {updated && ' (수정됨)'}
          </div>
          <p style={{whiteSpace:'pre-wrap'}}>{post.content}</p>
          {owned && (
            <div className="row">
              <button onClick={()=>setIsEditing(true)}>수정</button>
              <button className="secondary" onClick={remove}>삭제</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
