import React from 'react';

function Statistics({ tasks }) {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;

  return (
    <div>
      <h2>الإحصائيات</h2>
      <p>المهام الكلية: {totalTasks}</p>
      <p>المهام المكتملة: {completedTasks}</p>
      <p>النسبة المكتملة: {(completedTasks / totalTasks) * 100}%</p>
    </div>
  );
}

export default Statistics;
