// 1. Firebase 콘솔에서 발급받은 설정값을 아래 따옴표("") 안에 붙여 넣으세요.
const firebaseConfig = {
  apiKey: "AIzaSyBFfVSdDHB_GZz8pWb7bYDoWBK-wavWy9o",
  authDomain: "quiz-ka.firebaseapp.com",
  databaseURL: "https://quiz-ka-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "quiz-ka",
  storageBucket: "quiz-ka.firebasestorage.app",
  messagingSenderId: "374393689238",
  appId: "1:374393689238:web:8344d36964e34c6d801eb7"
};

// 2. 입력한 설정값으로 Firebase 앱을 시작(초기화)합니다.
firebase.initializeApp(firebaseConfig);

// 3. 다른 HTML 파일(index.html, join.html, present.html)에서 공통으로 쓸 데이터베이스 객체를 만듭니다.
const db = firebase.database();