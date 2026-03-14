// ===== Forms Library Webapp — app.js =====

// Inline data fallback (for file:// protocol where fetch is blocked by CORS)
const FORMS_DATA = [
  {"code":"BM.HCNS.01","name":"Phiếu Yêu Cầu Tuyển Dụng","dept":"HCNS","icon":"👤","desc":"Đề xuất tuyển dụng nhân sự mới cho bộ phận.","id":"1gJLXITc6Z5lnu1pP9PiD54jNT1Txjc-u2EK0Touy3A8","copyLink":"https://docs.google.com/document/d/1gJLXITc6Z5lnu1pP9PiD54jNT1Txjc-u2EK0Touy3A8/copy","instructions":["Ghi rõ vị trí, số lượng, mức lương đề xuất.","Đính kèm mô tả công việc (JD) chi tiết.","Trình Trưởng bộ phận phê duyệt trước khi gửi HR."]},
  {"code":"BM.HCNS.02","name":"Đơn Xin Nghỉ Phép","dept":"HCNS","icon":"🏖️","desc":"Đăng ký nghỉ phép năm, nghỉ ốm, nghỉ việc riêng.","id":"1UTHIsqUka8boDa1eWiHucM45HWMKLPolCYY4jS9bNcA","copyLink":"https://docs.google.com/document/d/1UTHIsqUka8boDa1eWiHucM45HWMKLPolCYY4jS9bNcA/copy","instructions":["Nộp đơn trước ít nhất 3 ngày làm việc.","Nghỉ ốm trên 2 ngày phải có giấy xác nhận bác sĩ.","Bàn giao công việc cho đồng nghiệp trước khi nghỉ."]},
  {"code":"BM.HCNS.03","name":"Tờ Trình Đề Xuất","dept":"HCNS","icon":"📝","desc":"Đề xuất phê duyệt các vấn đề phát sinh, mua sắm, nhân sự.","id":"1PQ77Hr8hXFtaBvm9_scAVNm4a7UBj6MPhOmopnKkC0U","copyLink":"https://docs.google.com/document/d/1PQ77Hr8hXFtaBvm9_scAVNm4a7UBj6MPhOmopnKkC0U/copy","instructions":["Nêu rõ lý do, nội dung đề xuất.","Đính kèm báo giá/tài liệu liên quan nếu có.","Trình ký theo phân quyền phê duyệt."]},
  {"code":"BM.KT.01","name":"Giấy Đề Nghị Tạm Ứng","dept":"KeToan","icon":"💸","desc":"Tạm ứng tiền công tác phí, mua hàng gấp.","id":"12PD0JmNYbQlbMto4zGr-i7yh9OkQvhv1v2GuFUQFPUQ","copyLink":"https://docs.google.com/document/d/12PD0JmNYbQlbMto4zGr-i7yh9OkQvhv1v2GuFUQFPUQ/copy","instructions":["Ghi rõ mục đích sử dụng tiền tạm ứng.","Cam kết hoàn ứng trong vòng 7 ngày làm việc.","Ký và ghi rõ họ tên người đề nghị."]},
  {"code":"BM.KT.02","name":"Đề Nghị Thanh Toán","dept":"KeToan","icon":"💰","desc":"Thanh toán chi phí công tác, mua sắm phục vụ công việc.","id":"19wUpwU_78OJC7nlMBoUySbZNoIrivgHA0q9oywpbiX8","copyLink":"https://docs.google.com/document/d/19wUpwU_78OJC7nlMBoUySbZNoIrivgHA0q9oywpbiX8/copy","instructions":["Đính kèm hoá đơn VAT gốc + biên bản bàn giao.","Ghi rõ số tiền bằng số và bằng chữ.","Không tẩy xóa trên phiếu."]},
  {"code":"BM.KT.03","name":"Phiếu Thu","dept":"KeToan","icon":"🧾","desc":"Xác nhận thu tiền mặt từ khách hàng, đối tác.","id":"1PTeppgb47FP31j_gBoiaNLTmlSTKFospHzLomHIZnSo","copyLink":"https://docs.google.com/document/d/1PTeppgb47FP31j_gBoiaNLTmlSTKFospHzLomHIZnSo/copy","instructions":["Lập thành 2 liên: 1 liên lưu sổ, 1 liên giao người nộp.","Ghi rõ số tiền bằng số và bằng chữ.","Đánh số phiếu theo thứ tự thời gian."]},
  {"code":"BM.KT.04","name":"Phiếu Chi","dept":"KeToan","icon":"💳","desc":"Xác nhận chi tiền mặt cho các khoản thanh toán.","id":"1I4fCaa8n4jOb0rp9Nxr22F8U8EsEtEV-CGNUqe2IAF0","copyLink":"https://docs.google.com/document/d/1I4fCaa8n4jOb0rp9Nxr22F8U8EsEtEV-CGNUqe2IAF0/copy","instructions":["Lập thành 2 liên: 1 liên lưu sổ, 1 liên giao người nhận.","Phải có đầy đủ chữ ký trước khi chi tiền.","Đánh số phiếu theo thứ tự thời gian."]},
  {"code":"BM.MH.01","name":"Phiếu Yêu Cầu Mua Hàng","dept":"MuaHang","icon":"🛒","desc":"Đề xuất mua sắm trang thiết bị, văn phòng phẩm.","id":"13Sh8Nzr-2LSTjWlTOndSKM9jiONpNFY4SYmrRZeaLRQ","copyLink":"https://docs.google.com/document/d/13Sh8Nzr-2LSTjWlTOndSKM9jiONpNFY4SYmrRZeaLRQ/copy","instructions":["Liệt kê rõ tên hàng, quy cách, số lượng.","Đính kèm tối thiểu 3 báo giá nếu tổng giá trị > 5.000.000đ.","Thời gian xử lý: 3-5 ngày làm việc."]},
  {"code":"BM.VH.01","name":"Biên Bản Họp","dept":"VanHanh","icon":"📋","desc":"Ghi nhận nội dung, quyết định và hành động sau cuộc họp.","id":"1MflU1UWqz0wYP_5sJsj0ckv6Tt38OYQA_CsD8agsIao","copyLink":"https://docs.google.com/document/d/1MflU1UWqz0wYP_5sJsj0ckv6Tt38OYQA_CsD8agsIao/copy","instructions":["Ghi nhận đầy đủ thành phần tham dự.","Liệt kê rõ từng quyết định và người chịu trách nhiệm.","Gửi biên bản cho tất cả người tham dự trong vòng 24h."]},
  {"code":"BM.VH.02","name":"Biên Bản Bàn Giao Công Việc","dept":"VanHanh","icon":"🤝","desc":"Bàn giao công việc khi nghỉ phép, chuyển bộ phận, nghỉ việc.","id":"1aq0K7K0RdSKbj3wpsDGAj3bb04QxkXWr0sjEc5p6W6c","copyLink":"https://docs.google.com/document/d/1aq0K7K0RdSKbj3wpsDGAj3bb04QxkXWr0sjEc5p6W6c/copy","instructions":["Liệt kê tất cả đầu việc đang dở dang.","Ghi rõ tình trạng từng đầu việc (hoàn thành / đang xử lý).","Cả hai bên ký xác nhận sau khi bàn giao xong."]},
  {"code":"BM.VH.03","name":"Biên Bản Nghiệm Thu","dept":"VanHanh","icon":"✅","desc":"Xác nhận hoàn thành công việc, dự án, dịch vụ.","id":"1uFBZoFc4u_aUL6Tx4wT5-7x8TzTgYnxRx_Y2UteCxCQ","copyLink":"https://docs.google.com/document/d/1uFBZoFc4u_aUL6Tx4wT5-7x8TzTgYnxRx_Y2UteCxCQ/copy","instructions":["Kiểm tra kỹ chất lượng trước khi ký nghiệm thu.","Ghi nhận cụ thể các hạng mục đạt/không đạt.","Nếu có lỗi, yêu cầu sửa chữa trước khi nghiệm thu lần 2."]},
  {"code":"BM.IT.01","name":"Phiếu Yêu Cầu Hỗ Trợ IT","dept":"IT","icon":"💻","desc":"Yêu cầu hỗ trợ kỹ thuật, cấp tài khoản, sửa lỗi hệ thống.","id":"1q2l6_DwXP_1Gx0Psf3y2Wy2dA_bE_1fOWF6T45Yrg4k","copyLink":"https://docs.google.com/document/d/1q2l6_DwXP_1Gx0Psf3y2Wy2dA_bE_1fOWF6T45Yrg4k/copy","instructions":["Mô tả chi tiết lỗi/vấn đề gặp phải.","Đính kèm ảnh chụp màn hình nếu có.","Thời gian xử lý: Khẩn cấp (1h), Bình thường (24h), Dài hạn (theo thỏa thuận)."]}
];

const DEPT_LABELS = {
  HCNS: 'Nhân sự',
  KeToan: 'Kế toán',
  MuaHang: 'Mua hàng',
  VanHanh: 'Vận hành',
  IT: 'IT'
};

// SVG icons per department (Lucide-style)
const DEPT_ICONS = {
  HCNS: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  KeToan: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  MuaHang: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>',
  VanHanh: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  IT: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
};

const DEFAULT_ICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>';

// ===== State =====
let forms = [];
let currentDept = 'all';
let searchQuery = '';

// ===== DOM =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const cardGrid = $('#cardGrid');
const searchInput = $('#searchInput');
const searchClear = $('#searchClear');
const filtersEl = $('#filters');
const emptyState = $('#emptyState');
const resultsInfo = $('#resultsInfo');
const totalCount = $('#totalCount');
const modalOverlay = $('#modalOverlay');
const modalClose = $('#modalClose');

// ===== Init =====
async function init() {
  try {
    const res = await fetch('data/forms.json');
    forms = await res.json();
  } catch (err) {
    // Fallback to inline data (for file:// protocol)
    forms = FORMS_DATA;
  }
  totalCount.textContent = forms.length;
  buildFilters();
  render();
  bindEvents();
}

// ===== Build Filter Chips =====
function buildFilters() {
  const depts = [...new Set(forms.map(f => f.dept))];
  depts.forEach(dept => {
    const chip = document.createElement('button');
    chip.className = 'chip';
    chip.dataset.dept = dept;
    chip.textContent = DEPT_LABELS[dept] || dept;
    filtersEl.appendChild(chip);
  });
}

// ===== Render Cards =====
function render() {
  const filtered = forms.filter(f => {
    const matchDept = currentDept === 'all' || f.dept === currentDept;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || 
      f.name.toLowerCase().includes(q) || 
      f.code.toLowerCase().includes(q) || 
      f.desc.toLowerCase().includes(q) ||
      (DEPT_LABELS[f.dept] || '').toLowerCase().includes(q);
    return matchDept && matchSearch;
  });

  if (filtered.length === 0) {
    cardGrid.innerHTML = '';
    emptyState.style.display = 'block';
    resultsInfo.textContent = '';
    return;
  }

  emptyState.style.display = 'none';
  
  if (searchQuery || currentDept !== 'all') {
    resultsInfo.textContent = `Hiển thị ${filtered.length} / ${forms.length} biểu mẫu`;
  } else {
    resultsInfo.textContent = '';
  }

  cardGrid.innerHTML = filtered.map(f => `
    <article class="card" data-id="${f.id}" tabindex="0" role="button"
             aria-label="Xem chi tiết ${f.name}">
      <div class="card-top">
        <div class="card-icon">${DEPT_ICONS[f.dept] || DEFAULT_ICON}</div>
        <div class="card-info">
          <div class="card-code">${f.code}</div>
          <h2 class="card-name">${f.name}</h2>
        </div>
      </div>
      <p class="card-desc">${f.desc}</p>
      <div class="card-footer">
        <span class="card-dept">${DEPT_LABELS[f.dept] || f.dept}</span>
        <span class="card-action">
          Xem chi tiết
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </span>
      </div>
    </article>
  `).join('');
}

// ===== Open Modal =====
function openModal(formId) {
  const form = forms.find(f => f.id === formId);
  if (!form) return;

  $('#modalIcon').innerHTML = DEPT_ICONS[form.dept] || DEFAULT_ICON;
  $('#modalCode').textContent = form.code;
  $('#modalTitle').textContent = form.name;
  $('#modalDesc').textContent = form.desc;
  
  const instrEl = $('#modalInstructions');
  instrEl.innerHTML = form.instructions.map(i => `<li>${i}</li>`).join('');

  $('#modalCopyBtn').href = form.copyLink;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ===== Events =====
function bindEvents() {
  // Search
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    searchClear.classList.toggle('visible', searchQuery.length > 0);
    render();
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    searchClear.classList.remove('visible');
    searchInput.focus();
    render();
  });

  // Filter chips
  filtersEl.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    currentDept = chip.dataset.dept;
    $$('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    render();
  });

  // Card click → open modal
  cardGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (card) openModal(card.dataset.id);
  });

  cardGrid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const card = e.target.closest('.card');
      if (card) openModal(card.dataset.id);
    }
  });

  // Close modal
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

// ===== Start =====
document.addEventListener('DOMContentLoaded', init);
