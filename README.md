# React + Firebase 미니 게시판

과제 요구사항을 만족하는 **로그인(이메일/비밀번호, Google)**, **글 입력/조회/수정/삭제**, **Firebase Hosting 배포** 예제입니다.

## 빠른 시작

```bash
# 1) 의존성 설치
npm i

# 2) 환경변수 설정
cp .env.sample .env
# .env 파일에 Firebase 웹 앱 설정 값 입력

# 3) 개발 서버
npm run dev

# 4) 빌드
npm run build
```

## Firebase 설정

1. Firebase 콘솔에서 프로젝트 생성 → Web 앱 추가
2. **Authentication → Sign-in method**에서 Email/Password, Google 제공자 활성화
3. **Firestore** 데이터베이스 생성(생성 모드) 후 `posts` 컬렉션이 자동 생성되도록 앱에서 글을 한 번 등록
4. 보안 규칙 배포
   ```bash
   # firebase-tools 설치(없다면)
   npm i -g firebase-tools

   # 로그인
   firebase login

   # 규칙 배포
   firebase deploy --only firestore:rules
   ```

## Hosting 배포

```bash
# 초기 설정
firebase init hosting
# ? 프로젝트 선택 → 기존 프로젝트 선택
# ? public 디렉터리 → dist
# ? SPA로 설정 → Yes

# 빌드 후 배포
npm run build
firebase deploy --only hosting
```

## 체크리스트 (채점 기준 대응)

- [x] Email/Password 회원가입 및 로그인
- [x] Google 인증 회원가입/로그인
- [x] 로그인 후 글 입력 시 목록 표시
- [x] 글 조회/수정/삭제 (CRUD)
- [x] Firestore 문서 추가/가져오기(onSnapshot)
- [x] Firebase Hosting 배포 가능 설정

## 폴더 구조

```
mini-board-firebase/
├─ firebase/
│  ├─ firestore.rules
├─ src/
│  ├─ components/
│  │  ├─ PostForm.jsx
│  │  ├─ PostItem.jsx
│  │  ├─ ProtectedRoute.jsx
│  ├─ context/
│  │  └─ AuthContext.jsx
│  ├─ pages/
│  │  ├─ Board.jsx
│  │  └─ Login.jsx
│  ├─ App.jsx
│  ├─ firebase.js
│  ├─ main.jsx
│  ├─ styles.css
├─ .env.sample
├─ .gitignore
├─ firebase.json
├─ .firebaserc
├─ index.html
├─ package.json
├─ vite.config.js
└─ README.md
```

> 과제 원문 요구사항: React 문법으로 로그인, 글 입력/조회/수정/삭제 구현 및 Firebase Hosting 배포, 인증은 **이메일/비밀번호 + Google** 필수, Firestore 문서 추가/가져오기, 인증된 회원의 글 입력/조회.


