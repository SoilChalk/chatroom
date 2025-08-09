import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="header">
        Xlab 聊天室
      </header>
      <main className="main-content">
        <aside className="sidebar">
          <h2>在线用户</h2>
          {/* 用户列表 */}
        </aside>
        <section className="chat-area">
          {/* 聊天消息 */}
          <p>欢迎来到聊天室！</p>
        </section>
      </main>
    </div>
  );
}

export default App;
