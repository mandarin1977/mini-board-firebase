import { useEffect, useState } from 'react'
import { db } from '../firebase'
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import PostItem from './PostItem.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function PostList() {
  const [posts, setPosts] = useState([])
  const { user } = useAuth()

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, (snap) => {
      const items = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      setPosts(items)
    })
    return () => unsub()
  }, [])

  return (
    <ul>
      {posts.map(p => (
        <li key={p.id}>
          <PostItem post={p} owned={p.userId === user?.uid} />
        </li>
      ))}
      {posts.length === 0 && <p className="badge">아직 글이 없습니다. 첫 글을 작성해보세요!</p>}
    </ul>
  )
}
