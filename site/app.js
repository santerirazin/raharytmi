(() => {
  const config = window.MONEYWISE_CONFIG || {};
  const configReady = /^https:\/\/.+\.supabase\.co$/.test(config.supabaseUrl || "") &&
    !!config.supabaseKey && !config.supabaseKey.includes("YOUR_");
  const DEFAULT_CATEGORIES = ["Groceries", "Transport", "Housing", "Dining", "Health", "Entertainment", "Clothing", "Subscriptions", "Salary", "Other"];
  const $ = (selector) => document.querySelector(selector);
  const authView = $("#auth-view");
  const appView = $("#app-view");
  let supabaseClient = null;
  let session = null;
  let transactions = [];
  let categories = [];
  let goals = [];
  let activeTab = "transactions";
  let statsStart = null;
  let statsEnd = null;

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const formatMoney = (value) => new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2, maximumFractionDigits: 2
  }).format(Number(value || 0));
  const dateToISO = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const todayISO = () => dateToISO(new Date());
  const monthStartISO = () => {
    const now = new Date();
    return dateToISO(new Date(now.getFullYear(), now.getMonth(), 1));
  };
  const userId = () => session?.user?.id;

  function showMessage(message, type = "success") {
    const box = $("#app-message");
    box.textContent = message;
    box.classList.remove("hidden", "error");
    if (type === "error") box.classList.add("error");
    window.clearTimeout(showMessage.timer);
    showMessage.timer = window.setTimeout(() => box.classList.add("hidden"), 6000);
  }

  function showAuthMessage(message, success = false) {
    const box = $("#auth-message");
    box.textContent = message || "";
    box.classList.toggle("success", success);
  }

  function setAuthMode(mode) {
    const registering = mode === "signup";
    $("#auth-title").textContent = registering ? "Create your account" : "Welcome back";
    $("#auth-description").textContent = registering
      ? "Start tracking your money with a free account."
      : "Sign in to pick up where you left off.";
    $("#auth-submit").textContent = registering ? "Create account" : "Sign in";
    $("#auth-toggle").textContent = registering ? "Already have an account? Sign in" : "Create an account";
    $("#confirm-wrap").classList.toggle("hidden", !registering);
    $("#forgot-password").classList.toggle("hidden", registering);
    $("#auth-password").autocomplete = registering ? "new-password" : "current-password";
    $("#auth-confirm").required = registering;
    showAuthMessage("");
    authView.dataset.mode = mode;
  }

  async function renderSession(newSession) {
    session = newSession;
    if (!session) {
      appView.classList.add("hidden");
      authView.classList.remove("hidden");
      return;
    }
    authView.classList.add("hidden");
    appView.classList.remove("hidden");
    $("#user-email").textContent = session.user.email || "Account";
    try {
      await seedDefaultCategories();
      await refreshAll();
    } catch (error) {
      showMessage(error.message || "Could not load your data.", "error");
    }
  }

  async function seedDefaultCategories() {
    const defaults = DEFAULT_CATEGORIES.map((name) => ({ user_id: userId(), name }));
    const { error } = await supabaseClient.from("categories").upsert(defaults, {
      onConflict: "user_id,name", ignoreDuplicates: true
    });
    if (error) throw error;
  }

  async function loadRows() {
    const [txResult, categoryResult, goalResult] = await Promise.all([
      supabaseClient.from("transactions").select("id,transaction_date,kind,category,amount,note,receipt_path,created_at")
        .eq("user_id", userId()).order("transaction_date", { ascending: false }).order("created_at", { ascending: false }),
      supabaseClient.from("categories").select("id,name").eq("user_id", userId()).order("name"),
      supabaseClient.from("goals").select("id,name,target,saved,created_at").eq("user_id", userId()).order("created_at", { ascending: false })
    ]);
    for (const result of [txResult, categoryResult, goalResult]) if (result.error) throw result.error;
    transactions = txResult.data || [];
    categories = categoryResult.data || [];
    goals = goalResult.data || [];
  }

  async function refreshAll() {
    await loadRows();
    populateCategorySelect();
    renderTransactions();
    renderSummary();
    renderCategories();
    renderGoals();
    renderStatistics();
  }

  function populateCategorySelect() {
    const select = $("#tx-category");
    const previous = select.value;
    select.innerHTML = categories.map((item) => `<option value="${escapeHtml(item.name)}">${escapeHtml(item.name)}</option>`).join("");
    if (categories.some((item) => item.name === previous)) select.value = previous;
  }

  async function signedReceiptUrl(path) {
    const { data, error } = await supabaseClient.storage.from("receipts").createSignedUrl(path, 60 * 15);
    return error ? "" : data.signedUrl;
  }

  async function renderTransactions() {
    const body = $("#transaction-rows");
    $("#transaction-count").textContent = String(transactions.length);
    $("#transactions-empty").classList.toggle("hidden", transactions.length !== 0);
    if (!transactions.length) {
      body.innerHTML = "";
      return;
    }
    const urls = await Promise.all(transactions.map((tx) => tx.receipt_path ? signedReceiptUrl(tx.receipt_path) : ""));
    body.innerHTML = transactions.map((tx, index) => {
      const income = tx.kind === "Income";
      const signed = urls[index];
      return `<tr>
        <td>${escapeHtml(tx.transaction_date)}</td>
        <td><span class="kind-pill ${income ? "income" : "expense"}">${income ? "Income" : "Expense"}</span></td>
        <td>${escapeHtml(tx.category)}</td>
        <td class="amount ${income ? "positive" : "negative"}">${income ? "+" : "−"}${formatMoney(tx.amount)}</td>
        <td>${escapeHtml(tx.note || "—")}</td>
        <td>${signed ? `<a class="receipt-link" href="${escapeHtml(signed)}" target="_blank" rel="noopener">Open</a>` : (tx.receipt_path ? "Unavailable" : "—")}</td>
        <td><button class="icon-button delete-transaction" data-id="${escapeHtml(tx.id)}" aria-label="Delete transaction">×</button></td>
      </tr>`;
    }).join("");
  }

  function renderSummary() {
    const currentBalance = transactions.reduce((sum, tx) => sum + (tx.kind === "Income" ? 1 : -1) * Number(tx.amount), 0);
    const monthStart = monthStartISO();
    const today = todayISO();
    const inMonth = transactions.filter((tx) => tx.transaction_date >= monthStart && tx.transaction_date <= today);
    const income = inMonth.filter((tx) => tx.kind === "Income").reduce((sum, tx) => sum + Number(tx.amount), 0);
    const expense = inMonth.filter((tx) => tx.kind === "Expense").reduce((sum, tx) => sum + Number(tx.amount), 0);
    $("#balance-value").textContent = formatMoney(currentBalance);
    $("#income-value").textContent = formatMoney(income);
    $("#expense-value").textContent = formatMoney(expense);
  }

  function renderCategories() {
    const container = $("#category-list");
    if (!categories.length) {
      container.innerHTML = `<p class="muted small-text">No categories yet.</p>`;
      return;
    }
    container.innerHTML = categories.map((category) => {
      const count = transactions.filter((tx) => tx.category === category.name).length;
      return `<article class="category-card"><div><strong>${escapeHtml(category.name)}</strong><div class="muted small-text">${count} transaction${count === 1 ? "" : "s"}</div></div><button class="icon-button delete-category" data-id="${escapeHtml(category.id)}" data-name="${escapeHtml(category.name)}" aria-label="Delete category">×</button></article>`;
    }).join("");
  }

  function renderGoals() {
    const list = $("#goal-list");
    $("#goals-empty").classList.toggle("hidden", goals.length !== 0);
    list.innerHTML = goals.map((goal) => {
      const pct = Math.min(100, Math.round(Number(goal.saved) / Number(goal.target) * 100));
      return `<article class="goal-card">
        <div class="goal-top"><div><h3>${escapeHtml(goal.name)}</h3><span class="goal-values">${formatMoney(goal.saved)} saved of ${formatMoney(goal.target)}</span></div>
          <div class="goal-actions"><button class="button subtle compact add-to-goal" data-id="${escapeHtml(goal.id)}">Add savings</button><button class="icon-button delete-goal" data-id="${escapeHtml(goal.id)}" aria-label="Delete goal">×</button></div></div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div><div class="progress-label"><span>${pct}% complete</span><span>${formatMoney(Math.max(0, Number(goal.target) - Number(goal.saved)))} to go</span></div>
      </article>`;
    }).join("");
  }

  function getStatsRange() {
    const value = $("#period-select").value;
    const end = value === "custom" ? $("#period-end").value || todayISO() : todayISO();
    let start;
    if (value === "all") {
      start = transactions.length ? transactions.reduce((min, tx) => tx.transaction_date < min ? tx.transaction_date : min, transactions[0].transaction_date) : end;
    } else if (value === "custom") {
      start = $("#period-start").value || end;
    } else {
      const day = new Date(`${end}T12:00:00`);
      day.setDate(day.getDate() - Number(value) + 1);
      start = dateToISO(day);
    }
    return { start, end };
  }

  function renderStatistics() {
    if (!$("#period-select")) return;
    const range = getStatsRange();
    const from = range.start <= range.end ? range.start : range.end;
    const to = range.start <= range.end ? range.end : range.start;
    const inside = transactions.filter((tx) => tx.transaction_date >= from && tx.transaction_date <= to);
    const income = inside.filter((tx) => tx.kind === "Income").reduce((sum, tx) => sum + Number(tx.amount), 0);
    const expense = inside.filter((tx) => tx.kind === "Expense").reduce((sum, tx) => sum + Number(tx.amount), 0);
    const before = transactions.filter((tx) => tx.transaction_date < from).reduce((sum, tx) => sum + (tx.kind === "Income" ? 1 : -1) * Number(tx.amount), 0);
    const balance = before + income - expense;
    const net = income - expense;
    $("#stats-balance").textContent = formatMoney(balance);
    $("#stats-income").textContent = formatMoney(income);
    $("#stats-expenses").textContent = formatMoney(expense);
    $("#stats-period-label").textContent = `${from} — ${to}`;
    $("#period-net").textContent = `${net >= 0 ? "+" : "−"}${formatMoney(Math.abs(net))}`;
    $("#period-net").className = net >= 0 ? "positive" : "negative";
    drawChart(from, to, before);
  }

  function drawChart(from, to, openingBalance) {
    const canvas = $("#balance-chart");
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    const width = rect.width, height = rect.height;
    const left = 46, right = 12, top = 14, bottom = 28;
    const data = [];
    const day = new Date(`${from}T12:00:00`);
    const finish = new Date(`${to}T12:00:00`);
    let balance = openingBalance;
    while (day <= finish && data.length < 400) {
      const iso = dateToISO(day);
      for (const tx of transactions) if (tx.transaction_date === iso) balance += (tx.kind === "Income" ? 1 : -1) * Number(tx.amount);
      data.push({ date: iso, value: balance });
      day.setDate(day.getDate() + 1);
    }
    if (!data.length) return;
    const values = data.map((item) => item.value);
    let min = Math.min(...values), max = Math.max(...values);
    const pad = (max - min) * .12 || Math.max(1, Math.abs(max) * .08);
    min -= pad; max += pad;
    const x = (index) => left + (width - left - right) * (data.length === 1 ? .5 : index / (data.length - 1));
    const y = (value) => top + (height - top - bottom) * (1 - (value - min) / (max - min));
    ctx.font = "10px DM Sans, sans-serif";
    ctx.textBaseline = "middle";
    for (let line = 0; line < 4; line++) {
      const val = min + (max - min) * line / 3;
      const py = y(val);
      ctx.strokeStyle = "#edf0f5"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(left, py); ctx.lineTo(width - right, py); ctx.stroke();
      ctx.fillStyle = "#98a2b3"; ctx.textAlign = "right"; ctx.fillText(formatMoney(val), left - 8, py);
    }
    ctx.beginPath();
    data.forEach((point, index) => index ? ctx.lineTo(x(index), y(point.value)) : ctx.moveTo(x(index), y(point.value)));
    ctx.lineTo(x(data.length - 1), height - bottom); ctx.lineTo(x(0), height - bottom); ctx.closePath();
    const fill = ctx.createLinearGradient(0, top, 0, height - bottom);
    fill.addColorStop(0, "rgba(70,104,232,.20)"); fill.addColorStop(1, "rgba(70,104,232,.01)");
    ctx.fillStyle = fill; ctx.fill();
    ctx.beginPath();
    data.forEach((point, index) => index ? ctx.lineTo(x(index), y(point.value)) : ctx.moveTo(x(index), y(point.value)));
    ctx.strokeStyle = "#506de4"; ctx.lineWidth = 2.2; ctx.lineJoin = "round"; ctx.stroke();
    ctx.fillStyle = "#98a2b3"; ctx.font = "9px DM Sans, sans-serif"; ctx.textAlign = "left";
    ctx.fillText(from, left, height - 8); ctx.textAlign = "right"; ctx.fillText(to, width - right, height - 8);
  }

  async function uploadReceipt(file) {
    if (!file) return null;
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100) || "receipt";
    const path = `${userId()}/${crypto.randomUUID()}-${safeName}`;
    const { error } = await supabaseClient.storage.from("receipts").upload(path, file, {
      cacheControl: "3600", upsert: false, contentType: file.type || "application/octet-stream"
    });
    if (error) throw error;
    return path;
  }

  async function deleteReceipt(path) {
    if (!path) return;
    const { error } = await supabaseClient.storage.from("receipts").remove([path]);
    if (error) console.warn("Receipt cleanup failed:", error.message);
  }

  function parseReceiptText(text) {
    const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const amounts = (line) => [...line.matchAll(/(?<![\d.,])(\d{1,3}(?:[ \u00a0]\d{3})+|\d+)[.,](\d{2})(?!\d)/g)]
      .map((match) => Number(`${match[1].replace(/[ \u00a0]/g, "")}.${match[2]}`));
    const totals = lines.filter((line) => /total|amount due|grand total|итог|всего|к оплате|сумма/i.test(line)).flatMap(amounts);
    const allAmounts = lines.flatMap(amounts);
    const total = totals.length ? Math.max(...totals) : allAmounts.length ? Math.max(...allAmounts) : null;
    const match = text.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})|\b(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})\b/);
    let date = null;
    if (match) {
      const year = Number(match[1] || match[6]);
      const month = Number(match[2] || match[5]);
      const day = Number(match[3] || match[4]);
      date = `${year < 100 ? 2000 + year : year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      if (Number.isNaN(new Date(`${date}T00:00:00`).getTime())) date = null;
    }
    return { total, date };
  }

  async function handleAuth(event) {
    event.preventDefault();
    if (!configReady) return;
    const mode = authView.dataset.mode || "signin";
    const email = $("#auth-email").value.trim();
    const password = $("#auth-password").value;
    const button = $("#auth-submit");
    button.disabled = true;
    showAuthMessage("");
    try {
      if (mode === "signup") {
        if (password !== $("#auth-confirm").value) throw new Error("Passwords do not match.");
        const { data, error } = await supabaseClient.auth.signUp({
          email, password, options: { emailRedirectTo: window.location.href.split("#")[0] }
        });
        if (error) throw error;
        if (!data.session) showAuthMessage("Check your email to confirm your account, then sign in.", true);
        else showAuthMessage("Account created. Your data will sync across devices.", true);
      } else {
        const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (error) {
      showAuthMessage(error.message || "Could not complete sign in.");
    } finally {
      button.disabled = false;
    }
  }

  async function saveTransaction(event) {
    event.preventDefault();
    const file = $("#tx-receipt").files[0] || null;
    let receiptPath = null;
    try {
      if (file) receiptPath = await uploadReceipt(file);
      const row = {
        user_id: userId(), transaction_date: $("#tx-date").value,
        kind: $("#tx-kind").value, category: $("#tx-category").value,
        amount: Number($("#tx-amount").value), note: $("#tx-note").value.trim(), receipt_path: receiptPath
      };
      const { error } = await supabaseClient.from("transactions").insert(row);
      if (error) throw error;
      $("#transaction-form").reset();
      $("#tx-date").value = todayISO();
      $("#receipt-name").textContent = "No file selected";
      showMessage("Transaction added.");
      await refreshAll();
    } catch (error) {
      if (receiptPath) await deleteReceipt(receiptPath);
      showMessage(error.message || "Could not save the transaction.", "error");
    }
  }

  async function createCategory(event) {
    event.preventDefault();
    const name = $("#category-name").value.trim();
    if (!name) return;
    const { error } = await supabaseClient.from("categories").insert({ user_id: userId(), name });
    if (error) return showMessage(error.message, "error");
    $("#category-form").reset();
    showMessage("Category added.");
    await refreshAll();
  }

  async function createGoal(event) {
    event.preventDefault();
    const { error } = await supabaseClient.from("goals").insert({
      user_id: userId(), name: $("#goal-name").value.trim(), target: Number($("#goal-target").value), saved: 0
    });
    if (error) return showMessage(error.message, "error");
    $("#goal-form").reset();
    showMessage("Savings goal created.");
    await refreshAll();
  }

  async function addSavings(id) {
    const goal = goals.find((item) => item.id === id);
    if (!goal) return;
    const input = window.prompt(`How much would you like to add to “${goal.name}”? Use a negative amount to withdraw.`);
    if (input === null || input.trim() === "") return;
    const amount = Number(input.replace(",", "."));
    if (!Number.isFinite(amount) || amount === 0) return showMessage("Enter a valid non-zero amount.", "error");
    const saved = Math.max(0, Number(goal.saved) + amount);
    const { error } = await supabaseClient.from("goals").update({ saved }).eq("id", id).eq("user_id", userId());
    if (error) return showMessage(error.message, "error");
    await refreshAll();
  }

  async function removeTransaction(id) {
    const tx = transactions.find((item) => item.id === id);
    if (!tx || !window.confirm("Delete this transaction?")) return;
    const { error } = await supabaseClient.from("transactions").delete().eq("id", id).eq("user_id", userId());
    if (error) return showMessage(error.message, "error");
    await deleteReceipt(tx.receipt_path);
    showMessage("Transaction deleted.");
    await refreshAll();
  }

  async function removeCategory(id, name) {
    if (!window.confirm(`Delete “${name}”? Existing transactions will keep this category name.`)) return;
    const { error } = await supabaseClient.from("categories").delete().eq("id", id).eq("user_id", userId());
    if (error) return showMessage(error.message, "error");
    showMessage("Category deleted.");
    await refreshAll();
  }

  async function removeGoal(id) {
    if (!window.confirm("Delete this savings goal?")) return;
    const { error } = await supabaseClient.from("goals").delete().eq("id", id).eq("user_id", userId());
    if (error) return showMessage(error.message, "error");
    showMessage("Goal deleted.");
    await refreshAll();
  }

  async function importLocalBackup(file) {
    if (!file) return;
    try {
      const backup = JSON.parse(await file.text());
      if (backup.format !== "moneywise-local-backup-v1") throw new Error("This file is not a Moneywise local backup.");
      const importedCategories = (backup.categories || []).map((item) => ({ user_id: userId(), name: item.name }));
      if (importedCategories.length) {
        const result = await supabaseClient.from("categories").upsert(importedCategories, { onConflict: "user_id,name", ignoreDuplicates: true });
        if (result.error) throw result.error;
      }
      const importedGoals = (backup.goals || []).map((goal) => ({
        user_id: userId(), legacy_id: goal.id, name: goal.name, target: Number(goal.target), saved: Number(goal.saved || 0)
      }));
      if (importedGoals.length) {
        const result = await supabaseClient.from("goals").upsert(importedGoals, { onConflict: "user_id,legacy_id" });
        if (result.error) throw result.error;
      }
      const importedTransactions = [];
      for (const tx of backup.transactions || []) {
        let receiptPath = null;
        if (tx.receipt?.base64) {
          const bytes = Uint8Array.from(atob(tx.receipt.base64), (char) => char.charCodeAt(0));
          const blob = new Blob([bytes], { type: tx.receipt.mime_type || "application/octet-stream" });
          const name = String(tx.receipt.name || "receipt").replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100);
          receiptPath = `${userId()}/import-${tx.id}-${name}`;
          const { error } = await supabaseClient.storage.from("receipts").upload(receiptPath, blob, { upsert: true, contentType: blob.type });
          if (error) throw new Error(`Receipt import failed (${name}): ${error.message}`);
        }
        importedTransactions.push({
          user_id: userId(), legacy_id: tx.id, transaction_date: tx.date,
          kind: tx.kind === "Доход" || tx.kind === "Income" ? "Income" : "Expense",
          category: tx.category || "Other", amount: Number(tx.amount), note: tx.note || "", receipt_path: receiptPath
        });
      }
      if (importedTransactions.length) {
        const { error } = await supabaseClient.from("transactions").upsert(importedTransactions, { onConflict: "user_id,legacy_id" });
        if (error) throw error;
      }
      showMessage(`Imported ${importedTransactions.length} transactions, ${importedGoals.length} goals, and ${importedCategories.length} categories.`);
      await refreshAll();
    } catch (error) {
      showMessage(error.message || "Could not import this backup.", "error");
    } finally {
      $("#import-file").value = "";
    }
  }

  async function scanReceipt() {
    const file = $("#tx-receipt").files[0];
    if (!file) return showMessage("Choose or take a receipt photo first.", "error");
    if (file.type === "application/pdf") return showMessage("OCR works with receipt images. You can still attach the PDF.", "error");
    if (!window.Tesseract) return showMessage("Receipt scanning could not load. Check your internet connection.", "error");
    const button = $("#scan-receipt");
    button.disabled = true;
    button.textContent = "Scanning…";
    try {
      const result = await window.Tesseract.recognize(file, "eng+rus");
      const extracted = parseReceiptText(result.data.text || "");
      if (extracted.total !== null) $("#tx-amount").value = extracted.total.toFixed(2);
      if (extracted.date) $("#tx-date").value = extracted.date;
      $("#tx-kind").value = "Expense";
      showMessage(extracted.total === null ? "Text scanned. Check the receipt and enter the amount." : "Receipt scanned. Review the date and amount.");
    } catch (error) {
      showMessage(error.message || "Could not scan this receipt.", "error");
    } finally {
      button.disabled = false;
      button.textContent = "Scan text";
    }
  }

  function setTab(tab) {
    activeTab = tab;
    document.querySelectorAll(".nav-item[data-tab]").forEach((item) => item.classList.toggle("active", item.dataset.tab === tab));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.toggle("hidden", panel.id !== `tab-${tab}`));
    $("#page-title").textContent = ({ transactions: "Transactions", statistics: "Statistics", categories: "Categories", goals: "Savings goals" })[tab];
    if (tab === "statistics") renderStatistics();
  }

  function bindEvents() {
    $("#auth-form").addEventListener("submit", handleAuth);
    $("#recovery-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const password = $("#new-password").value;
      const message = $("#recovery-message");
      if (password !== $("#new-password-confirm").value) {
        message.textContent = "Passwords do not match.";
        return;
      }
      const button = event.currentTarget.querySelector("button[type=submit]");
      button.disabled = true;
      const { error } = await supabaseClient.auth.updateUser({ password });
      button.disabled = false;
      if (error) {
        message.textContent = error.message;
        return;
      }
      $("#recovery-view").classList.add("hidden");
      $("#recovery-form").reset();
      showMessage("Password updated.");
    });
    $("#auth-toggle").addEventListener("click", () => setAuthMode((authView.dataset.mode || "signin") === "signup" ? "signin" : "signup"));
    $("#forgot-password").addEventListener("click", async () => {
      if (!configReady) return;
      const email = $("#auth-email").value.trim();
      if (!email) return showAuthMessage("Enter your email address first.");
      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: window.location.href.split("#")[0] });
      showAuthMessage(error ? error.message : "Password reset instructions sent. Check your email.", !error);
    });
    $("#sign-out").addEventListener("click", async () => {
      const { error } = await supabaseClient.auth.signOut();
      if (error) showMessage(error.message, "error");
    });
    $("#main-nav").addEventListener("click", (event) => {
      const button = event.target.closest("[data-tab]");
      if (button) setTab(button.dataset.tab);
    });
    $("#transaction-form").addEventListener("submit", saveTransaction);
    $("#tx-receipt").addEventListener("change", (event) => {
      $("#receipt-name").textContent = event.target.files[0]?.name || "No file selected";
    });
    $("#scan-receipt").addEventListener("click", scanReceipt);
    $("#transaction-rows").addEventListener("click", (event) => {
      const button = event.target.closest(".delete-transaction");
      if (button) removeTransaction(button.dataset.id);
    });
    $("#category-form").addEventListener("submit", createCategory);
    $("#category-list").addEventListener("click", (event) => {
      const button = event.target.closest(".delete-category");
      if (button) removeCategory(button.dataset.id, button.dataset.name);
    });
    $("#goal-form").addEventListener("submit", createGoal);
    $("#goal-list").addEventListener("click", (event) => {
      const add = event.target.closest(".add-to-goal");
      const remove = event.target.closest(".delete-goal");
      if (add) addSavings(add.dataset.id);
      if (remove) removeGoal(remove.dataset.id);
    });
    $("#period-select").addEventListener("change", () => {
      const custom = $("#period-select").value === "custom";
      $("#period-start").classList.toggle("hidden", !custom);
      $("#period-end").classList.toggle("hidden", !custom);
      if (custom) {
        $("#period-start").value ||= transactions.at(-1)?.transaction_date || todayISO();
        $("#period-end").value ||= todayISO();
      }
      renderStatistics();
    });
    $("#period-start").addEventListener("change", renderStatistics);
    $("#period-end").addEventListener("change", renderStatistics);
    $("#import-data").addEventListener("click", () => $("#import-file").click());
    $("#import-file").addEventListener("change", (event) => importLocalBackup(event.target.files[0]));
    window.addEventListener("resize", () => { if (activeTab === "statistics") renderStatistics(); });
    $("#tx-date").value = todayISO();
  }

  function initialize() {
    bindEvents();
    setAuthMode("signin");
    if (!configReady || !window.supabase?.createClient) {
      const warning = $("#setup-warning");
      warning.textContent = "Supabase is not configured yet. Follow WEB_SETUP.md and add your project URL and publishable key to site/config.js.";
      warning.classList.remove("hidden");
      $("#auth-submit").disabled = true;
      return;
    }
    supabaseClient = window.supabase.createClient(config.supabaseUrl, config.supabaseKey);
    supabaseClient.auth.onAuthStateChange((event, newSession) => {
      renderSession(newSession);
      if (event === "PASSWORD_RECOVERY") $("#recovery-view").classList.remove("hidden");
    });
    supabaseClient.auth.getSession().then(({ data, error }) => {
      if (error) showAuthMessage(error.message);
      renderSession(data?.session || null);
    });
  }

  initialize();
})();
