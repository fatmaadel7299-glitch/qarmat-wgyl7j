import React from 'react';

function Header({ currentPage, setCurrentPage }) {
  return (
    <header>
      <nav>
        <ul>
          <li>
            <button
              className={currentPage === 'tasks' ? 'active' : ''}
              onClick={() => setCurrentPage('tasks')}
            >
              المهام
            </button>
          </li>
          <li>
            <button
              className={currentPage === 'statistics' ? 'active' : ''}
              onClick={() => setCurrentPage('statistics')}
            >
              الإحصائيات
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
