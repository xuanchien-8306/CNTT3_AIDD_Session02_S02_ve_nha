
/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const status = typeof current === 'string'
    ? current.trim().toLowerCase()
    : 'all';

  const total = tasks.length;

  const done = tasks.filter(task => task.done === true).length;
  const active = total - done;

  const tabs = [
    { status: 'all', label: `Tất cả (${total})` },
    { status: 'active', label: `Đang làm (${active})` },
    { status: 'done', label: `Đã xong (${done})` }
  ];

  const selectedStatus = ['all', 'active', 'done'].includes(status)
    ? status
    : 'all';

  return tabs
    .map(tab => tab.status === selectedStatus
      ? `[${tab.label}]`
      : tab.label)
    .join(' · ');
}

module.exports = { renderTabs };
