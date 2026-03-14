const monthTitle = document.getElementById('monthTitle');
const dayGrid = document.getElementById('dayGrid');
const weekdayRow = document.getElementById('weekdayRow');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const goTodayBtn = document.getElementById('goToday');
const yearSelect = document.getElementById('yearSelect');
const monthSelect = document.getElementById('monthSelect');
const selectedInfo = document.getElementById('selectedInfo');

const weekdays = ['一', '二', '三', '四', '五', '六', '日'];
const monthNames = ['1 月', '2 月', '3 月', '4 月', '5 月', '6 月', '7 月', '8 月', '9 月', '10 月', '11 月', '12 月'];
let currentDate = new Date();
let selectedDate = null;

function formatDate(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function updateSelectedInfo() {
  if (!selectedDate) {
    selectedInfo.textContent = '已选日期：未选择';
    return;
  }
  const y = selectedDate.getFullYear();
  const m = selectedDate.getMonth() + 1;
  const d = selectedDate.getDate();
  selectedInfo.textContent = `已选日期：${y} 年 ${m} 月 ${d} 日`;
}

function renderWeekdays() {
  weekdayRow.innerHTML = '';
  weekdays.forEach((label, index) => {
    const cell = document.createElement('div');
    cell.className = `weekday ${index >= 5 ? 'weekend' : ''}`.trim();
    cell.textContent = label;
    weekdayRow.appendChild(cell);
  });
}

function createDayCell({ year, month, day, isOtherMonth, isToday }) {
  const dayCell = document.createElement('button');
  dayCell.type = 'button';
  dayCell.className = `day ${isOtherMonth ? 'other-month' : ''} ${isToday ? 'today' : ''}`.trim();
  dayCell.textContent = String(day);

  const cellDate = new Date(year, month, day);
  const cellKey = formatDate(year, month, day);
  const selectedKey = selectedDate
    ? formatDate(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate())
    : '';

  if (cellKey === selectedKey) {
    dayCell.classList.add('selected');
  }

  dayCell.addEventListener('click', () => {
    selectedDate = cellDate;
    currentDate = new Date(year, month, 1);
    renderCalendar(currentDate);
    updateSelectedInfo();
  });

  return dayCell;
}

function renderSelectors(year, month) {
  if (!yearSelect.options.length) {
    for (let y = year - 50; y <= year + 50; y += 1) {
      const option = document.createElement('option');
      option.value = String(y);
      option.textContent = `${y} 年`;
      yearSelect.appendChild(option);
    }
  }

  if (!monthSelect.options.length) {
    monthNames.forEach((label, index) => {
      const option = document.createElement('option');
      option.value = String(index);
      option.textContent = label;
      monthSelect.appendChild(option);
    });
  }

  yearSelect.value = String(year);
  monthSelect.value = String(month);
}

function renderCalendar(date) {
  const year = date.getFullYear();
  const month = date.getMonth();

  monthTitle.textContent = `${year} 年 ${month + 1} 月`;
  dayGrid.innerHTML = '';
  renderSelectors(year, month);

  const firstDay = new Date(year, month, 1);
  const firstWeekday = (firstDay.getDay() + 6) % 7;
  const lastDate = new Date(year, month + 1, 0).getDate();
  const prevLastDate = new Date(year, month, 0).getDate();

  for (let i = firstWeekday - 1; i >= 0; i -= 1) {
    const day = prevLastDate - i;
    const prevMonthDate = new Date(year, month, 0);
    dayGrid.appendChild(
      createDayCell({
        year: prevMonthDate.getFullYear(),
        month: prevMonthDate.getMonth(),
        day,
        isOtherMonth: true,
        isToday: false,
      }),
    );
  }

  const today = new Date();
  for (let day = 1; day <= lastDate; day += 1) {
    const isToday = year === today.getFullYear() && month === today.getMonth() && day === today.getDate();
    dayGrid.appendChild(createDayCell({ year, month, day, isOtherMonth: false, isToday }));
  }

  const totalCells = firstWeekday + lastDate;
  const nextMonthDays = (7 - (totalCells % 7)) % 7;
  for (let day = 1; day <= nextMonthDays; day += 1) {
    const nextMonthDate = new Date(year, month + 1, 1);
    dayGrid.appendChild(
      createDayCell({
        year: nextMonthDate.getFullYear(),
        month: nextMonthDate.getMonth(),
        day,
        isOtherMonth: true,
        isToday: false,
      }),
    );
  }
}

prevMonthBtn.addEventListener('click', () => {
  currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
  renderCalendar(currentDate);
});

nextMonthBtn.addEventListener('click', () => {
  currentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
  renderCalendar(currentDate);
});

goTodayBtn.addEventListener('click', () => {
  const today = new Date();
  selectedDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  currentDate = new Date(today.getFullYear(), today.getMonth(), 1);
  renderCalendar(currentDate);
  updateSelectedInfo();
});

yearSelect.addEventListener('change', () => {
  currentDate = new Date(Number(yearSelect.value), currentDate.getMonth(), 1);
  renderCalendar(currentDate);
});

monthSelect.addEventListener('change', () => {
  currentDate = new Date(currentDate.getFullYear(), Number(monthSelect.value), 1);
  renderCalendar(currentDate);
});

renderWeekdays();
renderCalendar(currentDate);
updateSelectedInfo();
