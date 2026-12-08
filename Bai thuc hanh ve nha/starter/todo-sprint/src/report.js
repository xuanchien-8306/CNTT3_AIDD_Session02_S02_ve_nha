/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()];
  const counts = {};

  for (const task of tasks) {
    if (!task || task.done === true || !Object.prototype.hasOwnProperty.call(task, 'due')) {
      continue;
    }

    const due = task.due;
    if (typeof due !== 'string' || due === '') {
      continue;
    }

    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(due);
    if (!dateOnly) {
      continue;
    }
    const year = Number(dateOnly[1]);
    const month = Number(dateOnly[2]);
    const day = Number(dateOnly[3]);
    const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const daysInMonth = [
      31, leapYear ? 29 : 28, 31, 30, 31, 30,
      31, 31, 30, 31, 30, 31
    ];
    if (month < 1 || month > 12 || day < 1 || day > daysInMonth[month - 1]) {
      continue;
    }
    const dueDate = [year, month, day];

    const isOverdue =
      dueDate[0] < today[0] ||
      (dueDate[0] === today[0] && dueDate[1] < today[1]) ||
      (dueDate[0] === today[0] && dueDate[1] === today[1] && dueDate[2] < today[2]);
    if (!isOverdue) {
      continue;
    }

    const name = typeof task.assignee === 'string' ? task.assignee.trim() : '';
    const assignee = name || 'Chưa giao';
    if (Object.prototype.hasOwnProperty.call(counts, assignee)) {
      counts[assignee] += 1;
    } else {
      Object.defineProperty(counts, assignee, {
        value: 1,
        enumerable: true,
        configurable: true,
        writable: true
      });
    }
  }

  return counts;
}
module.exports = { countOverdueByAssignee };
