export const DPI_CHOICES = [
  { value: 0, label: 'Không giới hạn' },
  { value: 72, label: '72 dpi' },
  { value: 96, label: '96 dpi' },
  { value: 144, label: '144 dpi' },
  { value: 150, label: '150 dpi' },
  { value: 200, label: '200 dpi' },
  { value: 300, label: '300 dpi' },
];

export const SECTIONS = [
  {
    title: 'Chuyển trang thành ảnh',
    fields: [
      { key: 'rasterizePages', type: 'bool', label: 'Chuyển từng trang thành ảnh',
        help: 'Cho PDF chỉ có ảnh, không có lớp chữ chọn được, ví dụ bản scan. Mỗi trang thành một ảnh, giảm mạnh trang nhiều vector. Engine từ chối làm vậy khi tài liệu còn lớp chữ.' },
      { key: 'rasterizeDpi', type: 'range', label: 'Độ phân giải ảnh trang', min: 36, max: 600,
        help: 'Cao hơn thì giữ nhiều chi tiết hơn.' },
      { key: 'rasterizeQuality', type: 'range', label: 'Chất lượng ảnh trang', min: 1, max: 100,
        help: 'Chất lượng JPEG cho trang đã chuyển thành ảnh.' },
      { key: 'rasterizeText', type: 'bool', label: 'Chuyển cả trang có chữ thành ảnh',
        help: 'Bỏ qua chốt bảo vệ lớp chữ. Chữ không chọn được nữa và liên kết hết bấm được.' },
    ],
  },
  {
    title: 'Ảnh',
    fields: [
      { key: 'imageQuality', type: 'range', label: 'Chất lượng ảnh', min: 20, max: 100,
        help: 'Thấp hơn thì file nhỏ hơn nhưng vệt nén JPEG rõ hơn.' },
      { key: 'maxDpi', type: 'dpi', label: 'Độ phân giải tối đa',
        help: 'Ảnh vượt mức này sẽ giảm độ phân giải. Chọn Không giới hạn để giữ nguyên.' },
      { key: 'forceDownsample', type: 'bool', label: 'Luôn giảm về đúng độ phân giải đó',
        help: 'Giảm kể cả khi ảnh chỉ vượt giới hạn một chút.' },
      { key: 'grayscale', type: 'bool', label: 'Chuyển sang thang xám' },
      { key: 'reduceColor', type: 'bool', label: 'Giảm độ phức tạp màu' },
      { key: 'clipImages', type: 'bool', label: 'Cắt phần ảnh không nhìn thấy' },
      { key: 'removeAlternates', type: 'bool', label: 'Bỏ ảnh thay thế' },
      { key: 'flattenIcc', type: 'bool', label: 'Đơn giản hoá hồ sơ màu lớn' },
      { key: 'preferJpx', type: 'bool', label: 'Ưu tiên JPEG 2000 cho ảnh chụp' },
      { key: 'lossless', type: 'bool', label: 'Không mất chất lượng (không mã hoá lại ảnh)',
        help: 'Tắt mọi bước giảm chất lượng, độ phân giải và nén mất dữ liệu trên ảnh.' },
    ],
  },
  {
    title: 'Phông chữ',
    fields: [
      { key: 'subsetFonts', type: 'bool', label: 'Rút gọn phông nhúng theo ký tự dùng' },
      { key: 'removeStandardFonts', type: 'bool', label: 'Bỏ nhúng phông chuẩn' },
      { key: 'unembedAliasedFonts', type: 'bool', label: 'Bỏ nhúng phông giống phông chuẩn',
        help: 'Arial, Times New Roman và Courier New chuyển sang phông tương đương có sẵn.' },
      { key: 'mergeFonts', type: 'bool', label: 'Gộp và khử trùng lặp phông' },
    ],
  },
  {
    title: 'Nội dung',
    fields: [
      { key: 'removeAnnots', type: 'bool', label: 'Làm phẳng chú thích (giữ trường nhập và liên kết)' },
      { key: 'flattenForms', type: 'bool', label: 'Làm phẳng trường biểu mẫu',
        help: 'Trường biểu mẫu không điền được nữa.' },
      { key: 'flattenLinks', type: 'bool', label: 'Làm phẳng liên kết',
        help: 'Liên kết không bấm được nữa.' },
      { key: 'removeSignatures', type: 'bool', label: 'Bỏ chữ ký số',
        help: 'PDF đã ký sẽ được nén thay vì giữ nguyên. Hình chữ ký nhìn thấy vẫn còn, nhưng file không còn chữ ký số hợp lệ.' },
    ],
  },
  {
    title: 'Dọn dẹp',
    fields: [
      { key: 'removeThumbnails', type: 'bool', label: 'Bỏ ảnh thu nhỏ của trang' },
      { key: 'removeAppData', type: 'bool', label: 'Bỏ dữ liệu ứng dụng' },
      { key: 'removeThreads', type: 'bool', label: 'Bỏ luồng bài viết (article threads)' },
      { key: 'removeSpiderInfo', type: 'bool', label: 'Bỏ thông tin lưu từ web' },
      { key: 'removeStructTree', type: 'bool', label: 'Bỏ cây cấu trúc tài liệu',
        help: 'Mất thẻ cấu trúc mà trình đọc màn hình cần.' },
      { key: 'removeOutputIntents', type: 'bool', label: 'Bỏ output intent (hồ sơ in)' },
    ],
  },
];

export const ALL_KEYS = SECTIONS.flatMap((s) => s.fields.map((f) => f.key));

export function sameOptions(a, b) {
  return ALL_KEYS.every((k) => a[k] === b[k]);
}

export function renderOptions(root, initial, onChange) {
  const state = { ...initial };
  const controls = new Map();

  for (const section of SECTIONS) {
    const details = document.createElement('details');
    details.className = 'optgroup';
    const summary = document.createElement('summary');
    summary.textContent = section.title;
    details.appendChild(summary);

    const body = document.createElement('div');
    body.className = 'optbody';

    for (const field of section.fields) {
      body.appendChild(buildField(field, state, controls, () => onChange({ ...state })));
    }
    details.appendChild(body);
    root.appendChild(details);
  }

  return (next) => {
    Object.assign(state, next);
    for (const [key, apply] of controls) apply(state[key]);
  };
}

function buildField(field, state, controls, notify) {
  const wrap = document.createElement('div');
  wrap.className = field.type === 'bool' ? 'optrow check' : 'optrow';

  if (field.type === 'bool') {
    const id = `opt-${field.key}`;
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = id;
    input.checked = Boolean(state[field.key]);
    input.addEventListener('change', () => {
      state[field.key] = input.checked;
      notify();
    });
    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = field.label;
    wrap.append(input, label);
    controls.set(field.key, (v) => { input.checked = Boolean(v); });
  } else if (field.type === 'range') {
    const id = `opt-${field.key}`;
    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = field.label;
    const line = document.createElement('div');
    line.className = 'rangeline';
    const input = document.createElement('input');
    input.type = 'range';
    input.id = id;
    input.min = String(field.min);
    input.max = String(field.max);
    input.value = String(state[field.key]);
    const out = document.createElement('span');
    out.className = 'rangeval';
    out.textContent = String(state[field.key]);
    input.addEventListener('input', () => {
      state[field.key] = Number(input.value);
      out.textContent = input.value;
      notify();
    });
    line.append(input, out);
    wrap.append(label, line);
    controls.set(field.key, (v) => { input.value = String(v); out.textContent = String(v); });
  } else if (field.type === 'dpi') {
    const id = `opt-${field.key}`;
    const label = document.createElement('label');
    label.htmlFor = id;
    label.textContent = field.label;
    const select = document.createElement('select');
    select.id = id;
    for (const choice of DPI_CHOICES) {
      const opt = document.createElement('option');
      opt.value = String(choice.value);
      opt.textContent = choice.label;
      select.appendChild(opt);
    }
    select.value = String(state[field.key]);
    select.addEventListener('change', () => {
      state[field.key] = Number(select.value);
      notify();
    });
    wrap.append(label, select);
    controls.set(field.key, (v) => { select.value = String(v); });
  }

  if (field.help) {
    const help = document.createElement('p');
    help.className = 'opthelp';
    help.textContent = field.help;
    wrap.appendChild(help);
  }
  return wrap;
}
