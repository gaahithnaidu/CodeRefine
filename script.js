// ── TRANSLATIONS ─────────────────────────────────────────────────────────────
const i18n = {
  en: {
    splash_sub: 'Clean. Analyze. Improve your code.',
    start: '▶ Start',
    welcome: 'Welcome Back',
    signin: 'Sign in to continue',
    username: 'Username',
    password: 'Password',
    username_ph: 'Enter username',
    password_ph: 'Enter password',
    login_btn: 'Login →',
    demo_hint: 'Demo: any username + password',
    editor: 'Editor',
    history: 'History',
    chart: 'Chart',
    settings: 'Settings',
    new_chat: 'New Chat',
    language: 'Language',
    theme: 'Theme',
    dark: 'Dark',
    light: 'Light',
    about: 'About',
    terms: 'Terms & Conditions',
    logout: 'Logout',
    member: 'Member',
    paste_code: '📝 Paste Your Code',
    paste_ph: 'Paste your code here...',
    refined_code: '✅ Refined Code',
    output_ph: 'Refined code will appear here...',
    refine: '✨ Refine',
    clear: '🗑 Clear',
    copy: '📋 Copy',
    save: '💾 Save',
    clear_history: '🗑 Clear All',
    total_refines: 'Total Refines',
    lines_processed: 'Lines Processed',
    saves: 'Saves',
    copies: 'Copies',
    about_text: 'CodeRefine is a lightweight code refinement tool. Paste your code, get instant suggestions, track history, and improve your codebase.',
    terms_1_title: '1. Usage', terms_1: 'This tool is for personal and educational use only.',
    terms_2_title: '2. Data', terms_2: 'All code stays in your browser. Nothing is sent to any server.',
    terms_3_title: '3. Liability', terms_3: 'We are not responsible for any issues from using the refined output.',
    terms_4_title: '4. Changes', terms_4: 'These terms may change at any time without prior notice.',
    no_history: '📭 No history yet. Refine some code first!',
    load: '📂 Load', delete: '🗑 Delete',
    refined_tag: '✓ Refined!', no_code: '⚠ No code to refine',
    err_fill: 'Please enter username and password.',
    confirm_clear: 'Clear all history?',
    save_first: 'Please refine the code first before saving.',
    copied: '✓ Copied!', saved: '✓ Saved!'
  },
  te: {
    splash_sub: 'మీ కోడ్‌ని శుభ్రంగా, విశ్లేషించండి.',
    start: '▶ ప్రారంభించు',
    welcome: 'స్వాగతం',
    signin: 'కొనసాగించడానికి లాగిన్ చేయండి',
    username: 'వినియోగదారు పేరు',
    password: 'పాస్‌వర్డ్',
    username_ph: 'వినియోగదారు పేరు నమోదు చేయండి',
    password_ph: 'పాస్‌వర్డ్ నమోదు చేయండి',
    login_btn: 'లాగిన్ →',
    demo_hint: 'డెమో: ఏదైనా యూజర్‌నేమ్ + పాస్‌వర్డ్',
    editor: 'ఎడిటర్',
    history: 'చరిత్ర',
    chart: 'చార్ట్',
    settings: 'సెట్టింగులు',
    new_chat: 'కొత్త చాట్',
    language: 'భాష',
    theme: 'థీమ్',
    dark: 'చీకటి',
    light: 'వెలుతురు',
    about: 'గురించి',
    terms: 'నిబంధనలు',
    logout: 'లాగ్ అవుట్',
    member: 'సభ్యుడు',
    paste_code: '📝 మీ కోడ్ పేస్ట్ చేయండి',
    paste_ph: 'ఇక్కడ కోడ్ పేస్ట్ చేయండి...',
    refined_code: '✅ శుద్ధి చేసిన కోడ్',
    output_ph: 'శుద్ధి చేసిన కోడ్ ఇక్కడ కనిపిస్తుంది...',
    refine: '✨ శుద్ధి చేయి',
    clear: '🗑 తొలగించు',
    copy: '📋 కాపీ',
    save: '💾 సేవ్',
    clear_history: '🗑 అన్నీ తొలగించు',
    total_refines: 'మొత్తం రిఫైన్‌లు',
    lines_processed: 'ప్రాసెస్ చేసిన లైన్లు',
    saves: 'సేవ్‌లు',
    copies: 'కాపీలు',
    about_text: 'CodeRefine ఒక సరళమైన కోడ్ రిఫైన్‌మెంట్ సాధనం.',
    terms_1_title: '1. వినియోగం', terms_1: 'ఈ సాధనం వ్యక్తిగత మరియు విద్యా అవసరాలకు మాత్రమే.',
    terms_2_title: '2. డేటా', terms_2: 'మీ కోడ్ మీ బ్రౌజర్‌లో ఉంటుంది. ఏ సర్వర్‌కూ పంపబడదు.',
    terms_3_title: '3. బాధ్యత', terms_3: 'రిఫైన్ చేసిన అవుట్‌పుట్ వల్ల కలిగే సమస్యలకు మేము బాధ్యులం కాదు.',
    terms_4_title: '4. మార్పులు', terms_4: 'ఈ నిబంధనలు ఏ సమయంలోనైనా మారవచ్చు.',
    no_history: '📭 చరిత్ర లేదు. ముందు కోడ్ రిఫైన్ చేయండి!',
    load: '📂 లోడ్', delete: '🗑 తొలగించు',
    refined_tag: '✓ శుద్ధి అయింది!', no_code: '⚠ కోడ్ లేదు',
    err_fill: 'దయచేసి యూజర్‌నేమ్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.',
    confirm_clear: 'అన్ని చరిత్రను తొలగించాలా?',
    save_first: 'సేవ్ చేయడానికి ముందు కోడ్ రిఫైన్ చేయండి.',
    copied: '✓ కాపీ అయింది!', saved: '✓ సేవ్ అయింది!'
  },
  zh: {
    splash_sub: '清理、分析、改进您的代码。',
    start: '▶ 开始',
    welcome: '欢迎回来',
    signin: '登录以继续',
    username: '用户名',
    password: '密码',
    username_ph: '输入用户名',
    password_ph: '输入密码',
    login_btn: '登录 →',
    demo_hint: '演示：任意用户名 + 密码',
    editor: '编辑器',
    history: '历史',
    chart: '图表',
    settings: '设置',
    new_chat: '新对话',
    language: '语言',
    theme: '主题',
    dark: '深色',
    light: '浅色',
    about: '关于',
    terms: '条款与条件',
    logout: '退出登录',
    member: '成员',
    paste_code: '📝 粘贴您的代码',
    paste_ph: '在此粘贴代码...',
    refined_code: '✅ 精炼后的代码',
    output_ph: '精炼后的代码将显示在此处...',
    refine: '✨ 精炼',
    clear: '🗑 清除',
    copy: '📋 复制',
    save: '💾 保存',
    clear_history: '🗑 清除全部',
    total_refines: '总精炼次数',
    lines_processed: '处理行数',
    saves: '保存次数',
    copies: '复制次数',
    about_text: 'CodeRefine 是一款轻量级代码精炼工具。',
    terms_1_title: '1. 使用', terms_1: '本工具仅供个人和教育用途。',
    terms_2_title: '2. 数据', terms_2: '所有代码保留在您的浏览器中，不会发送到任何服务器。',
    terms_3_title: '3. 责任', terms_3: '我们不对使用精炼输出造成的任何问题负责。',
    terms_4_title: '4. 变更', terms_4: '这些条款可能随时更改，恕不另行通知。',
    no_history: '📭 暂无历史记录，请先精炼一些代码！',
    load: '📂 加载', delete: '🗑 删除',
    refined_tag: '✓ 已精炼！', no_code: '⚠ 没有代码',
    err_fill: '请输入用户名和密码。',
    confirm_clear: '清除所有历史记录？',
    save_first: '请先精炼代码再保存。',
    copied: '✓ 已复制！', saved: '✓ 已保存！'
  },
  kn: {
    splash_sub: 'ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ, ವಿಶ್ಲೇಷಿಸಿ.',
    start: '▶ ಪ್ರಾರಂಭಿಸಿ',
    welcome: 'ಮರಳಿ ಸ್ವಾಗತ',
    signin: 'ಮುಂದುವರಿಯಲು ಲಾಗಿನ್ ಮಾಡಿ',
    username: 'ಬಳಕೆದಾರ ಹೆಸರು',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    username_ph: 'ಬಳಕೆದಾರ ಹೆಸರು ನಮೂದಿಸಿ',
    password_ph: 'ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ',
    login_btn: 'ಲಾಗಿನ್ →',
    demo_hint: 'ಡೆಮೋ: ಯಾವುದೇ ಬಳಕೆದಾರ ಹೆಸರು + ಪಾಸ್‌ವರ್ಡ್',
    editor: 'ಸಂಪಾದಕ',
    history: 'ಇತಿಹಾಸ',
    chart: 'ಚಾರ್ಟ್',
    settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    new_chat: 'ಹೊಸ ಚಾಟ್',
    language: 'ಭಾಷೆ',
    theme: 'ಥೀಮ್',
    dark: 'ಡಾರ್ಕ್',
    light: 'ಲೈಟ್',
    about: 'ಬಗ್ಗೆ',
    terms: 'ನಿಯಮಗಳು',
    logout: 'ಲಾಗ್ ಔಟ್',
    member: 'ಸದಸ್ಯ',
    paste_code: '📝 ನಿಮ್ಮ ಕೋಡ್ ಅಂಟಿಸಿ',
    paste_ph: 'ಇಲ್ಲಿ ಕೋಡ್ ಅಂಟಿಸಿ...',
    refined_code: '✅ ಸಂಸ್ಕರಿಸಿದ ಕೋಡ್',
    output_ph: 'ಸಂಸ್ಕರಿಸಿದ ಕೋಡ್ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ...',
    refine: '✨ ಸಂಸ್ಕರಿಸಿ',
    clear: '🗑 ತೆರವು',
    copy: '📋 ನಕಲು',
    save: '💾 ಉಳಿಸಿ',
    clear_history: '🗑 ಎಲ್ಲವನ್ನೂ ತೆರವು',
    total_refines: 'ಒಟ್ಟು ಸಂಸ್ಕರಣೆಗಳು',
    lines_processed: 'ಸಂಸ್ಕರಿಸಿದ ಸಾಲುಗಳು',
    saves: 'ಉಳಿತಾಯಗಳು',
    copies: 'ನಕಲುಗಳು',
    about_text: 'CodeRefine ಒಂದು ಸರಳ ಕೋಡ್ ಸಂಸ್ಕರಣ ಸಾಧನ.',
    terms_1_title: '1. ಬಳಕೆ', terms_1: 'ಈ ಸಾಧನ ವೈಯಕ್ತಿಕ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಉದ್ದೇಶಗಳಿಗೆ ಮಾತ್ರ.',
    terms_2_title: '2. ಡೇಟಾ', terms_2: 'ನಿಮ್ಮ ಕೋಡ್ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.',
    terms_3_title: '3. ಹೊಣೆಗಾರಿಕೆ', terms_3: 'ಸಂಸ್ಕರಿಸಿದ ಔಟ್‌ಪುಟ್‌ನಿಂದ ಉಂಟಾಗುವ ಸಮಸ್ಯೆಗಳಿಗೆ ನಾವು ಜವಾಬ್ದಾರರಲ್ಲ.',
    terms_4_title: '4. ಬದಲಾವಣೆಗಳು', terms_4: 'ಈ ನಿಯಮಗಳು ಯಾವಾಗ ಬೇಕಾದರೂ ಬದಲಾಗಬಹುದು.',
    no_history: '📭 ಇತಿಹಾಸ ಇಲ್ಲ. ಮೊದಲು ಕೋಡ್ ಸಂಸ್ಕರಿಸಿ!',
    load: '📂 ಲೋಡ್', delete: '🗑 ಅಳಿಸಿ',
    refined_tag: '✓ ಸಂಸ್ಕರಿಸಲಾಗಿದೆ!', no_code: '⚠ ಕೋಡ್ ಇಲ್ಲ',
    err_fill: 'ದಯವಿಟ್ಟು ಬಳಕೆದಾರ ಹೆಸರು ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.',
    confirm_clear: 'ಎಲ್ಲಾ ಇತಿಹಾಸ ತೆರವು ಮಾಡಬೇಕೆ?',
    save_first: 'ಉಳಿಸುವ ಮೊದಲು ಕೋಡ್ ಸಂಸ್ಕರಿಸಿ.',
    copied: '✓ ನಕಲಾಗಿದೆ!', saved: '✓ ಉಳಿಸಲಾಗಿದೆ!'
  },
  ml: {
    splash_sub: 'നിങ്ങളുടെ കോഡ് വൃത്തിയാക്കുക, വിശകലനം ചെയ്യുക.',
    start: '▶ ആരംഭിക്കുക',
    welcome: 'തിരിച്ചു സ്വാഗതം',
    signin: 'തുടരാൻ ലോഗിൻ ചെയ്യുക',
    username: 'ഉപയോക്തൃ നാമം',
    password: 'പാസ്‌വേഡ്',
    username_ph: 'ഉപയോക്തൃ നാമം നൽകുക',
    password_ph: 'പാസ്‌വേഡ് നൽകുക',
    login_btn: 'ലോഗിൻ →',
    demo_hint: 'ഡെമോ: ഏത് ഉപയോക്തൃ നാമവും + പാസ്‌വേഡും',
    editor: 'എഡിറ്റർ',
    history: 'ചരിത്രം',
    chart: 'ചാർട്ട്',
    settings: 'ക്രമീകരണങ്ങൾ',
    new_chat: 'പുതിയ ചാറ്റ്',
    language: 'ഭാഷ',
    theme: 'തീം',
    dark: 'ഡാർക്ക്',
    light: 'ലൈറ്റ്',
    about: 'കുറിച്ച്',
    terms: 'നിബന്ധനകൾ',
    logout: 'ലോഗ് ഔട്ട്',
    member: 'അംഗം',
    paste_code: '📝 കോഡ് ഒട്ടിക്കുക',
    paste_ph: 'ഇവിടെ കോഡ് ഒട്ടിക്കുക...',
    refined_code: '✅ പരിഷ്കരിച്ച കോഡ്',
    output_ph: 'പരിഷ്കരിച്ച കോഡ് ഇവിടെ കാണും...',
    refine: '✨ പരിഷ്കരിക്കുക',
    clear: '🗑 മായ്ക്കുക',
    copy: '📋 പകർത്തുക',
    save: '💾 സംരക്ഷിക്കുക',
    clear_history: '🗑 എല്ലാം മായ്ക്കുക',
    total_refines: 'ആകെ പരിഷ്കരണങ്ങൾ',
    lines_processed: 'പ്രോസസ്സ് ചെയ്ത വരികൾ',
    saves: 'സംരക്ഷണങ്ങൾ',
    copies: 'പകർപ്പുകൾ',
    about_text: 'CodeRefine ഒരു ലളിതമായ കോഡ് പരിഷ്കരണ ഉപകരണമാണ്.',
    terms_1_title: '1. ഉപയോഗം', terms_1: 'ഈ ഉപകരണം വ്യക്തിഗത, വിദ്യാഭ്യാസ ആവശ്യങ്ങൾക്ക് മാത്രം.',
    terms_2_title: '2. ഡേറ്റ', terms_2: 'നിങ്ങളുടെ കോഡ് ബ്രൗസറിൽ തന്നെ നിൽക്കും.',
    terms_3_title: '3. ബാധ്യത', terms_3: 'പരിഷ്കരിച്ച ഔട്ട്‌പുട്ട് ഉപയോഗിക്കുന്നതിൽ നിന്ന് ഉണ്ടാകുന്ന പ്രശ്നങ്ങൾക്ക് ഞങ്ങൾ ഉത്തരവാദിയല്ല.',
    terms_4_title: '4. മാറ്റങ്ങൾ', terms_4: 'ഈ നിബന്ധനകൾ എപ്പോൾ വേണമെങ്കിലും മാറാം.',
    no_history: '📭 ചരിത്രം ഇല്ല. ആദ്യം കോഡ് പരിഷ്കരിക്കുക!',
    load: '📂 ലോഡ്', delete: '🗑 ഇല്ലാതാക്കുക',
    refined_tag: '✓ പരിഷ്കരിച്ചു!', no_code: '⚠ കോഡ് ഇല്ല',
    err_fill: 'ദയവായി ഉപയോക്തൃ നാമവും പാസ്‌വേഡും നൽകുക.',
    confirm_clear: 'എല്ലാ ചരിത്രവും മായ്ക്കണോ?',
    save_first: 'സംരക്ഷിക്കുന്നതിന് മുമ്പ് കോഡ് പരിഷ്കരിക്കുക.',
    copied: '✓ പകർത്തി!', saved: '✓ സംരക്ഷിച്ചു!'
  }
};

// ── STATE ─────────────────────────────────────────────────────────────────────
let currentLang = 'en';
let currentUser = null;
let historyItems = [];
let stats = { total: 0, lines: 0, saves: 0, copies: 0 };

// ── LANGUAGE ──────────────────────────────────────────────────────────────────
function t(key) {
  return (i18n[currentLang] && i18n[currentLang][key]) || i18n['en'][key] || key;
}

function setLang(lang) {
  currentLang = lang;
  // Update lang pills on splash
  document.querySelectorAll('.lang-pill').forEach(p => p.classList.remove('active'));
  const pill = document.getElementById('lp-' + lang);
  if (pill) pill.classList.add('active');
  // Sync settings dropdown
  const sel = document.getElementById('lang-ui-select');
  if (sel) sel.value = lang;
  // Apply translations
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
}

// ── PAGE NAVIGATION ───────────────────────────────────────────────────────────
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
}

// ── LOGIN ─────────────────────────────────────────────────────────────────────
function doLogin() {
  const username = document.getElementById('input-username').value.trim();
  const password = document.getElementById('input-password').value.trim();
  const errEl = document.getElementById('login-error');
  if (!username || !password) { errEl.textContent = t('err_fill'); return; }
  errEl.textContent = '';
  currentUser = username;
  document.getElementById('profile-name').textContent = username;
  document.getElementById('avatar-letter').textContent = username[0].toUpperCase();
  document.getElementById('avatar-lg').textContent = username[0].toUpperCase();
  document.getElementById('pd-name').textContent = username;
  showPage('app');
  renderHistory();
  updateChart();
}

// ── LOGOUT ────────────────────────────────────────────────────────────────────
function doLogout() {
  currentUser = null;
  document.getElementById('input-username').value = '';
  document.getElementById('input-password').value = '';
  closeAllPanels();
  showPage('login');
}

// ── NEW CHAT ──────────────────────────────────────────────────────────────────
function newChat() {
  document.getElementById('input-code').value = '';
  document.getElementById('output-code').value = '';
  document.getElementById('refine-status').textContent = '';
  closeAllPanels();
  switchTab('editor', document.querySelectorAll('.nav-btn')[0]);
}

// ── SETTINGS & PROFILE ────────────────────────────────────────────────────────
function toggleSettings() {
  document.getElementById('profile-dropdown').classList.add('hidden');
  document.getElementById('settings-panel').classList.toggle('hidden');
}
function toggleProfile() {
  document.getElementById('settings-panel').classList.add('hidden');
  document.getElementById('profile-dropdown').classList.toggle('hidden');
}
function closeAllPanels() {
  document.getElementById('settings-panel').classList.add('hidden');
  document.getElementById('profile-dropdown').classList.add('hidden');
}
document.addEventListener('click', function(e) {
  if (!e.target.closest('#settings-panel') && !e.target.closest('.icon-btn'))
    document.getElementById('settings-panel').classList.add('hidden');
  if (!e.target.closest('#profile-dropdown') && !e.target.closest('.profile-pill'))
    document.getElementById('profile-dropdown').classList.add('hidden');
});

// ── THEME ─────────────────────────────────────────────────────────────────────
function toggleTheme() {
  const isLight = document.getElementById('theme-toggle').checked;
  document.body.classList.toggle('light', isLight);
  document.getElementById('theme-label').textContent = isLight ? t('light') : t('dark');
}

// ── TAB SWITCHING ─────────────────────────────────────────────────────────────
function switchTab(tab, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  btn.classList.add('active');
  if (tab === 'history') renderHistory();
  if (tab === 'chart') updateChart();
}

// ── CODE REFINE ───────────────────────────────────────────────────────────────
function refineCode() {
  const input = document.getElementById('input-code').value;
  const lang = document.getElementById('lang-select').value;
  if (!input.trim()) {
    document.getElementById('refine-status').textContent = t('no_code');
    return;
  }
  document.getElementById('output-code').value = processCode(input, lang);
  document.getElementById('refine-status').textContent = t('refined_tag');
  stats.total++;
  stats.lines += input.split('\n').length;
  updateChart();
}

function processCode(code, lang) {
  const lines = code.split('\n');
  const result = [
    `// ── Refined by CodeRefine [${new Date().toLocaleString()}] ──`,
    `// Language: ${lang}`, ''
  ];
  lines.forEach(line => {
    let r = line.trimEnd();
    if (['javascript','typescript'].includes(lang) && r.trim().length > 0) {
      const tr = r.trim();
      const skip = tr.endsWith(';')||tr.endsWith('{')||tr.endsWith('}')||tr.endsWith(',')||tr.startsWith('//')||tr.startsWith('/*')||tr.startsWith('*');
      if (!skip) r += ';';
    }
    result.push(r);
  });
  result.push('', '// ── End of refined code ──');
  return result.join('\n');
}

// ── ACTIONS ───────────────────────────────────────────────────────────────────
function clearInput() { document.getElementById('input-code').value = ''; document.getElementById('refine-status').textContent = ''; }
function clearOutput() { document.getElementById('output-code').value = ''; document.getElementById('refine-status').textContent = ''; }

function copyOutput() {
  const output = document.getElementById('output-code').value;
  if (!output.trim()) return;
  navigator.clipboard.writeText(output).then(() => {
    const btn = document.querySelector('.copy-btn');
    btn.textContent = t('copied');
    stats.copies++; updateChart();
    setTimeout(() => btn.textContent = t('copy'), 2000);
  });
}

function saveToHistory() {
  const input = document.getElementById('input-code').value.trim();
  const output = document.getElementById('output-code').value.trim();
  const lang = document.getElementById('lang-select').value;
  if (!output) { alert(t('save_first')); return; }
  historyItems.unshift({ id: Date.now(), lang, input, output, date: new Date().toLocaleString() });
  stats.saves++; updateChart();
  const btn = document.querySelector('.save-btn');
  btn.textContent = t('saved');
  setTimeout(() => btn.textContent = t('save'), 2000);
}

// ── HISTORY ───────────────────────────────────────────────────────────────────
function renderHistory() {
  const container = document.getElementById('history-list');
  if (!historyItems.length) {
    container.innerHTML = `<div class="empty-state">${t('no_history')}</div>`;
    return;
  }
  container.innerHTML = '';
  historyItems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'history-card';
    card.innerHTML = `
      <div class="history-card-header">
        <span class="history-lang">${item.lang}</span>
        <span class="history-date">${item.date}</span>
      </div>
      <div class="history-preview">${escHtml(item.input.slice(0, 120))}</div>
      <div class="history-actions">
        <button class="h-btn" onclick="loadFromHistory(${item.id})">${t('load')}</button>
        <button class="h-btn" onclick="deleteHistory(${item.id})">${t('delete')}</button>
      </div>`;
    container.appendChild(card);
  });
}

function loadFromHistory(id) {
  const item = historyItems.find(x => x.id === id);
  if (!item) return;
  document.getElementById('input-code').value = item.input;
  document.getElementById('output-code').value = item.output;
  document.getElementById('lang-select').value = item.lang;
  switchTab('editor', document.querySelectorAll('.nav-btn')[0]);
}

function deleteHistory(id) {
  historyItems = historyItems.filter(x => x.id !== id);
  renderHistory();
}

function clearHistory() {
  if (!confirm(t('confirm_clear'))) return;
  historyItems = [];
  renderHistory();
}

// ── CHART ─────────────────────────────────────────────────────────────────────
function updateChart() {
  document.getElementById('chart-total').textContent = stats.total;
  document.getElementById('chart-lines').textContent = stats.lines;
  document.getElementById('chart-saves').textContent = stats.saves;
  document.getElementById('chart-copies').textContent = stats.copies;
  const max = Math.max(stats.total, stats.lines, stats.saves, stats.copies, 1);
  document.getElementById('bar-total').style.width = (stats.total / max * 100) + '%';
  document.getElementById('bar-lines').style.width = (stats.lines / max * 100) + '%';
  document.getElementById('bar-saves').style.width = (stats.saves / max * 100) + '%';
  document.getElementById('bar-copies').style.width = (stats.copies / max * 100) + '%';
}

// ── MODALS ────────────────────────────────────────────────────────────────────
function openModal(id) { document.getElementById(id).classList.add('open'); closeAllPanels(); }
function closeModal(id, e) { if (!e || e.target.id === id) document.getElementById(id).classList.remove('open'); }

// ── UTILS ─────────────────────────────────────────────────────────────────────
function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}