import { useAuth } from '../context/AuthContext.jsx'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'
import PostForm from '../components/PostForm.jsx'
import PostList from '../components/PostList.jsx'
import { Link } from 'react-router-dom'

export default function Board() {
  const { user } = useAuth()

  return (
    <div className="container">
      <header>
        <h1>미니 게시판</h1>
        <div className="row">
          <span className="badge">{user?.email || user?.displayName}</span>
          <button className="secondary" onClick={() => signOut(auth)}>로그아웃</button>
        </div>
      </header>
      <div className="card" style={{marginBottom:12}}>
        <PostForm />
      </div>
      <div className="card">
        <PostList />
      </div>
    </div>
  )
}
