
import { supabase } from "../src/lib/supabaseClient.js";

document.addEventListener('DOMContentLoaded', async () => {

  // Inject professional admin styles
  const adminStyles = document.createElement("style");
  adminStyles.textContent = `
    :root {
      --admin-bg: #f9fafb;
      --panel-bg: #ffffff;
      --border-color: #e5e7eb;
      --text-primary: #111827;
      --text-secondary: #6b7280;
      --accent-blue: #3b82f6;
      --accent-green: #10b981;
      --accent-red: #ef4444;
      --accent-yellow: #f59e0b;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 24px;
    }
    .stat-card {
      background-color: var(--panel-bg);
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      border: 1px solid var(--border-color);
    }
    .stat-card h3 {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-secondary);
      margin: 0 0 8px 0;
    }
    .stat-card p {
      font-size: 28px;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0;
    }
    .admin-main-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.65fr) minmax(320px, 1fr);
      gap: 24px;
      align-items: start;
    }
    .transactions-panel {
      background-color: var(--panel-bg);
      border-radius: 14px;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
      border: 1px solid var(--border-color);
      overflow: hidden;
      scroll-margin-top: 120px;
    }
    .transactions-header {
      padding: 16px 20px;
      border-bottom: 1px solid var(--border-color);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .transactions-header h2 {
      font-size: 17px;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0;
    }
    .filters {
      display: flex;
      gap: 12px;
      padding: 14px 20px;
      flex-wrap: wrap;
      background-color: #f8fafc;
      border-bottom: 1px solid var(--border-color);
    }
    .filters input, .filters select {
      padding: 10px 12px;
      min-height: 42px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 14px;
      background-color: var(--panel-bg);
      color: var(--text-primary);
    }
    .filters input {
      flex: 1 1 220px;
    }
    .filters input:focus, .filters select:focus {
      outline: 2px solid var(--accent-blue);
      border-color: var(--accent-blue);
    }
    .transactions-table-container {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }
    .transactions-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
    }
    .transactions-table th, .transactions-table td {
      padding: 12px 16px;
      font-size: 13.5px;
      white-space: nowrap;
    }
      
    .transactions-table thead { background-color: #f8fafc; }
    .transactions-table th { font-weight: 600; color: var(--text-secondary); font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; }
    .transactions-table tbody tr { border-top: 1px solid var(--border-color); }
    .transactions-table tbody tr:hover { background-color: #f8fafc; }
    .address-col {
      max-width: 240px;
      overflow: hidden;
      text-overflow: ellipsis;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 12.5px;
    }
    .status-badge {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
    }
    .status-badge.success,
    .status-badge.successful { background-color: #d1fae5; color: #065f46; }
    .status-badge.failed { background-color: #fee2e2; color: #991b1b; }
    .status-badge.pending { background-color: #fef3c7; color: #92400e; }
    .action-buttons {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .action-buttons .btn {
      border: 1px solid transparent;
      cursor: pointer;
      font-size: 13px;
      font-weight: 600;
      padding: 6px 12px;
      min-height: 36px;
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
    }
    .action-buttons .btn.approve {
      background: #ecfdf5;
      color: #059669;
      border-color: #a7f3d0;
    }
    .action-buttons .btn.approve:hover {
      background: #10b981;
      color: #ffffff;
    }
    .action-buttons .btn.reject {
      background: #fef2f2;
      color: #dc2626;
      border-color: #fecaca;
    }
    .action-buttons .btn.reject:hover {
      background: #ef4444;
      color: #ffffff;
    }
    .chat-panel {
      display: flex;
      flex-direction: column;
      background-color: var(--panel-bg);
      border-radius: 14px;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
      border: 1px solid var(--border-color);
      height: 72vh;
      max-height: 760px;
      min-height: 460px;
      overflow: hidden;
      scroll-margin-top: 120px;
      transition: box-shadow 0.25s ease;
    }
    .chat-panel.expanded {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100%;
      z-index: 99999;
      border-radius: 0;
      margin: 0;
      max-height: none;
    }
    .chat-interface {
      display: flex;
      flex-grow: 1;
      overflow: hidden;
    }
    .user-list-container {
      width: 220px;
      border-right: 1px solid var(--border-color);
      overflow-y: auto;
      background-color: #f9fafb;
    }
    .user-list-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      cursor: pointer;
      border-bottom: 1px solid var(--border-color);
      font-size: 14px;
    }
    .user-list-item:hover { background-color: #f3f4f6; }
    .user-list-item.selected { background-color: var(--accent-blue); color: white; }
    .user-email { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .unread-badge {
      background-color: var(--accent-red);
      color: white;
      border-radius: 50%;
      font-size: 11px;
      font-weight: 600;
      min-width: 20px;
      height: 20px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 2px;
    }
    .chat-area { flex: 1; display: flex; flex-direction: column; }
    .chat-header { padding: 12px 16px; border-bottom: 1px solid var(--border-color); font-weight: 600; display: flex; align-items: center; }
    .expand-admin-btn {
      background: none;
      border: none;
      font-size: 18px;
      cursor: pointer;
      color: var(--text-secondary);
      margin-left: auto;
      padding: 0 8px;
    }
    .expand-admin-btn:hover { color: var(--text-primary); }
    .messages-container { flex-grow: 1; padding: 16px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; }
    .message-bubble { padding: 10px 14px; border-radius: 16px; max-width: 75%; word-break: break-word; line-height: 1.5; }
    .message-bubble.admin { background-color: var(--accent-blue); color: white; border-bottom-right-radius: 4px; align-self: flex-end; }
    .message-bubble.user { background-color: #e5e7eb; color: var(--text-primary); border-bottom-left-radius: 4px; align-self: flex-start; }
    .admin-reply-form { display: flex; padding: 12px; border-top: 1px solid var(--border-color); gap: 10px; }
    #adminReplyInput { flex-grow: 1; border: 1px solid #d1d5db; border-radius: 6px; padding: 8px 12px; font-size: 14px; }
    #adminReplyInput:focus { outline: 2px solid var(--accent-blue); border-color: var(--accent-blue); }
    #adminSendBtn { padding: 8px 16px; border: none; background-color: var(--accent-blue); color: white; border-radius: 6px; cursor: pointer; font-weight: 600; }
    #adminSendBtn:hover { background-color: #2563eb; }
    #adminFileIndicator {
      font-size: 12px;
      padding: 6px 12px;
      color: #6b7280;
      background: #f9fafb;
      border-top: 1px solid var(--border-color);
      display: none;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    #adminAttachBtn {
      background: none;
      border: none;
      font-size: 18px;
      padding: 0 10px;
      cursor: pointer;
      color: var(--text-secondary);
    }
    #adminAttachBtn:hover {
      color: var(--text-primary);
    }
    @media (max-width: 1120px) {
      .admin-main-grid { grid-template-columns: 1fr; }
      .chat-panel { height: 68vh; min-height: 440px; }
    }
    @media (max-width: 768px) {
      .filters { flex-direction: column; align-items: stretch; padding: 12px 14px; gap: 10px; }
      .filters input, .filters select { width: 100%; font-size: 16px; }
      .transactions-header { padding: 14px; }

      /* Mobile Card-View Transformation for Transactions & Support Tables */
      .transactions-table-container { overflow-x: visible; }
      .transactions-table thead { display: none; }
      .transactions-table,
      .transactions-table tbody,
      .transactions-table tr,
      .transactions-table td {
        display: block;
        width: 100%;
      }
      .transactions-table tbody {
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        background: #f8fafc;
      }
      .transactions-table tbody tr {
        background: #ffffff;
        border: 1px solid var(--border-color);
        border-radius: 12px;
        padding: 12px 14px;
        box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
      }
      .transactions-table tbody tr:hover { background: #ffffff; }
      .transactions-table td {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        padding: 7px 0;
        border-bottom: 1px solid #f1f5f9;
        white-space: normal;
        text-align: right;
        font-size: 13.5px;
      }
      .transactions-table td:last-child {
        border-bottom: none;
        padding-bottom: 2px;
      }
      .transactions-table td::before {
        content: attr(data-label);
        font-size: 11.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--text-secondary);
        text-align: left;
        flex-shrink: 0;
      }
      .transactions-table td[colspan]::before {
        display: none;
      }
      .transactions-table td[colspan] {
        justify-content: center;
        text-align: center;
      }
      .address-col {
        min-width: 0;
        max-width: none;
        word-break: break-all;
        overflow: visible;
        text-overflow: clip;
      }
      .action-buttons {
        justify-content: flex-end;
        flex-wrap: wrap;
        width: 100%;
      }
      .action-buttons .btn {
        flex: 1 1 110px;
        min-height: 42px;
      }

      /* Mobile Chat Layout */
      .chat-interface { flex-direction: column; }
      .user-list-container {
        width: 100%;
        max-height: 60px;
        border-right: none;
        border-bottom: 1px solid var(--border-color);
        display: flex;
        flex-direction: row;
        overflow-x: auto;
        overflow-y: hidden;
        -webkit-overflow-scrolling: touch;
      }
      .user-list-item {
        border-bottom: none;
        border-right: 1px solid var(--border-color);
        white-space: nowrap;
        flex-shrink: 0;
        padding: 10px 14px;
      }
      .chat-panel { height: 72dvh; min-height: 420px; }
      .chat-panel.expanded { height: 100dvh; }
      .message-bubble { max-width: 88%; font-size: 14px; }
      .admin-reply-form { padding: 10px; gap: 8px; }
      #adminReplyInput { font-size: 16px; min-height: 42px; }
      #adminSendBtn { min-height: 42px; padding: 8px 16px; }
    }
  `;
  document.head.appendChild(adminStyles);

  /* =========================
     SUPABASE INIT
  ========================== */
 
  /* =========================
     DOM ELEMENTS
  ========================== */
  const tableBody = document.getElementById('tableBody');
  const searchInput = document.getElementById('searchInput');
  const statusFilter = document.getElementById('statusFilter');

  const totalCount = document.getElementById('totalCount');
  const pendingCount = document.getElementById('pendingCount');
  const successCount = document.getElementById('successCount');
  const failedCount = document.getElementById('failedCount');

  // Chat elements
  const userListDiv = document.getElementById("userList");
  const adminMessagesDiv = document.getElementById("adminMessages");
  const adminInput = document.getElementById("adminReplyInput");
  const adminSendBtn = document.getElementById("adminSendBtn");
  const chatUserTitle = document.getElementById("chatUserTitle");

  let adminAttachBtn, adminFileInput, adminFileIndicator;
  if (adminInput && adminInput.parentNode) {
    adminFileInput = document.createElement("input");
    adminFileInput.type = "file";
    adminFileInput.id = "adminFileInput";
    adminFileInput.style.display = "none";
    
    adminAttachBtn = document.createElement("button");
    adminAttachBtn.innerHTML = "📎";
    adminAttachBtn.id = "adminAttachBtn";
    adminAttachBtn.title = "Attach file or image";
    adminAttachBtn.onclick = () => adminFileInput.click();

    adminInput.parentNode.insertBefore(adminAttachBtn, adminSendBtn);
    adminInput.parentNode.insertBefore(adminFileInput, adminSendBtn);

    adminFileIndicator = document.createElement("div");
    adminFileIndicator.id = "adminFileIndicator";
    adminInput.parentNode.parentNode.insertBefore(adminFileIndicator, adminInput.parentNode);
  }

  let adminSelectedFile = null;
  if (adminFileInput) {
    adminFileInput.addEventListener("change", (e) => {
      adminSelectedFile = e.target.files[0];
      if (adminSelectedFile) {
        adminFileIndicator.textContent = `📎 Attached: ${adminSelectedFile.name}`;
        adminFileIndicator.style.display = "block";
      } else {
        adminFileIndicator.style.display = "none";
      }
    });
  }
  
  // Admin Chat Expand Feature
  let adminExpandBtn = document.createElement("button");
  adminExpandBtn.innerHTML = "⛶";
  adminExpandBtn.className = "expand-admin-btn";
  adminExpandBtn.title = "Expand chat";
  
  const chatHeader = document.querySelector('.chat-header');
  if (chatHeader) chatHeader.appendChild(adminExpandBtn);

  let isAdminExpanded = false;
  const chatPanel = document.querySelector('.chat-panel');
  if (chatPanel) {
    adminExpandBtn.addEventListener('click', () => {
      isAdminExpanded = !isAdminExpanded;
      if (isAdminExpanded) {
        chatPanel.classList.add('expanded');
        adminExpandBtn.innerHTML = '⤢';
        adminExpandBtn.title = 'Collapse chat';
        document.body.style.overflow = 'hidden';
      } else {
        chatPanel.classList.remove('expanded');
        adminExpandBtn.innerHTML = '⛶';
        adminExpandBtn.title = 'Expand chat';
        document.body.style.overflow = '';
      }
      setTimeout(() => {
        if (adminMessagesDiv) adminMessagesDiv.scrollTop = adminMessagesDiv.scrollHeight;
      }, 310);
    });
  }

  let allData = [];
  let selectedUserId = null;

  /* =========================
     AUTH CHECK
  ========================== */
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    window.location.href = 'login.html';
    return;
  }

  const user = session.user;

  const { data: adminProfile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (!adminProfile || adminProfile.role !== 'admin') {
    alert('Access denied');
    window.location.href = 'dashboard.html';
    return;
  }

  /* =========================
     LOGOUT
  ========================== */
  document.getElementById('logoutBtn')?.addEventListener('click', async () => {
    await supabase.auth.signOut();
    window.location.href = 'index.html';
  });

  /* =========================
     TRANSACTION SYSTEM
  ========================== */
  async function fetchTransactions() {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select(`
          id,
          amount,
          type,
          status,
          method,
          address,
          plan,
          contract_duration,
          duration,
          created_at,
          user_id,
          profiles!transactions_user_id_fkey (
            email,
            balance,
            profit_balance
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;

      allData = data || [];
        console.log("[DEBUG] Fetched transactions:", allData);
      updateStats();
      renderTransactions(allData);

    } catch (err) {
      console.error('Fetch error:', err);
      alert('Failed to fetch transactions');
    }
  }

  function updateStats() {
    totalCount.textContent = allData.length;
    pendingCount.textContent = allData.filter(x => (x.status || '').toLowerCase().trim() === 'pending').length;
    successCount.textContent = allData.filter(x => (x.status || '').toLowerCase().trim() === 'successful').length;
    failedCount.textContent = allData.filter(x => (x.status || '').toLowerCase().trim() === 'failed').length;
  }

  function formatDuration(val) {
    if (!val) return 'N/A';
    const v = val.toLowerCase();
    if (v === 'daily') return 'Daily';
    if (v === 'weekly') return 'Weekly';
    if (v === 'monthly') return 'Monthly';
    return 'N/A';
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderTransactions(data) {
    // Completely align headers to match the row data perfectly
    const theadRow = document.querySelector('.transactions-table thead tr');
    if (theadRow && !theadRow.dataset.headersFixed) {
      theadRow.innerHTML = `
        <th>Email</th>
        <th>Type</th>
        <th>Amount</th>
        <th>Plan</th>
        <th>Duration</th>
        <th>Method</th>
        <th>Address</th>
        <th>Status</th>
        <th>Date</th>
        <th>Action</th>
      `;
      theadRow.dataset.headersFixed = 'true';
    }

    tableBody.innerHTML = '';

    if (!data.length) {
      tableBody.innerHTML = `<tr><td colspan="10">No transactions</td></tr>`;
      return;
    }

    data.forEach(tx => {
      const email = escapeHtml(tx.profiles?.email || '⚠️ Missing');
      const rawStatus = tx.status || 'Pending';
      const statusLower = rawStatus.toLowerCase().trim();
      const safeId = escapeHtml(tx.id);

      const row = document.createElement('tr');
      row.innerHTML = `
        <td data-label="Email">${email}</td>
        <td data-label="Type">${escapeHtml(tx.type)}</td>
        <td data-label="Amount">$${Number(tx.amount).toFixed(2)}</td>
        <td data-label="Plan">${escapeHtml(tx.plan || '-')}</td>
        <td data-label="Duration">${tx.duration ? `${escapeHtml(tx.duration)} Days` : formatDuration(tx.contract_duration)}</td>
        <td data-label="Method">${escapeHtml(tx.method || '-')}</td>
        <td data-label="Address" class="address-col" title="${escapeHtml(tx.address || '')}">${escapeHtml(tx.address || '-')}</td>
        <td data-label="Status"><span class="status-badge ${escapeHtml(statusLower)}">${escapeHtml(rawStatus)}</span></td>
        <td data-label="Date">${new Date(tx.created_at).toLocaleString()}</td>
        <td data-label="Action" class="action-buttons">
          ${
            statusLower === 'pending'
              ? `<button class="btn approve" title="Approve" onclick="approve('${safeId}')">✔ Approve</button><button class="btn reject" title="Reject" onclick="reject('${safeId}')">✖ Reject</button>`
              : '-'
          }
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  function applyFilters() {
    const search = searchInput.value.toLowerCase();
    const status = statusFilter.value;

    let filtered = [...allData];
    if (search) {
      filtered = filtered.filter(tx =>
        (tx.profiles?.email || '').toLowerCase().includes(search) ||
        (tx.type || '').toLowerCase().includes(search) ||
        (tx.method || '').toLowerCase().includes(search)
      );
    }
    if (status !== 'all') {
      filtered = filtered.filter(tx => (tx.status || '').toLowerCase().trim() === status.toLowerCase());
    }
    renderTransactions(filtered);
  }

  searchInput?.addEventListener('input', applyFilters);
  statusFilter?.addEventListener('change', applyFilters);

  window.approve = async (transactionId) => {
    try {
      const { error } = await supabase.rpc('approve_transaction', {
        txn_id: transactionId
      });

      if (error) throw error;

      alert('Transaction approved successfully');

      // Refresh all relevant data
      fetchTransactions();
      if (typeof fetchUsers === 'function') fetchUsers();
      if (typeof fetchDashboard === 'function') fetchDashboard();
      
      if (typeof window.refreshInvestments === 'function') {
        window.refreshInvestments();
      }

    } catch (err) {
      console.error(err);
      alert(err.message || 'Transaction failed');
    }
  };

  window.reject = async (transactionId) => {
    await supabase.from('transactions').update({ status: 'Failed' }).eq('id', transactionId);
    fetchTransactions();
  };

  /* =========================
     ADMIN CHAT SYSTEM
  ========================== */

  async function loadUsers() {
    if (!userListDiv) return;

    const { data, error } = await supabase
      .from("messages")
      .select("user_id, sender, is_read, profiles(email)")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("User fetch error:", error);
      return;
    }

    const uniqueUsers = {};
    data.forEach(msg => {
      if (!uniqueUsers[msg.user_id]) uniqueUsers[msg.user_id] = { ...msg, unreadCount: 0 };
      if (msg.sender === "user" && msg.is_read === false) uniqueUsers[msg.user_id].unreadCount++;
    });

    userListDiv.innerHTML = "";

    Object.values(uniqueUsers).forEach(user => {
      const div = document.createElement("div");
      div.className = "user-list-item";
      div.dataset.userId = user.user_id;

      const label = document.createElement("span");
      label.className = "user-email";
      label.textContent = user.profiles?.email || user.user_id;

      const badge = document.createElement("span");
      badge.className = "unread-badge";
      badge.textContent = user.unreadCount;
      if (user.unreadCount === 0) {
        badge.style.display = "none";
      }

      div.appendChild(label);
      div.appendChild(badge);

      div.onclick = () => selectUser(user.user_id, label.textContent, badge);
      userListDiv.appendChild(div);
    });
  }

  async function selectUser(userId, label, badge) {
    selectedUserId = userId;
    if (chatUserTitle) chatUserTitle.textContent = `Chat with ${label}`;

    await loadMessages(userId);
    await markMessagesRead(userId);
    if (badge) {
      badge.textContent = "0"; // Explicitly reset count
      badge.style.display = "none"; // Guarantee removal from view
    }

    // Highlight selected user
    document.querySelectorAll('.user-list-item').forEach(item => {
      item.classList.remove('selected');
    });
    document.querySelector(`.user-list-item[data-user-id="${userId}"]`)?.classList.add('selected');
  }

  async function loadMessages(userId) {
    if (!adminMessagesDiv) return;

    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Message load error:", error);
      return;
    }

    adminMessagesDiv.innerHTML = "";
    data.forEach(msg => {
      const div = document.createElement("div");
      div.className = `message-bubble ${msg.sender}`;
      
      if (msg.file_url) {
        if (msg.file_type && msg.file_type.startsWith('image/')) {
          const img = document.createElement('img');
          img.style.maxWidth = '100%';
          img.style.borderRadius = '8px';
          img.style.marginBottom = msg.message ? '8px' : '0';
          img.style.cursor = 'pointer';
          div.appendChild(img);

          if (msg.file_url.startsWith('http')) {
            img.src = msg.file_url;
            img.onclick = () => window.open(msg.file_url, '_blank');
          } else {
            img.alt = 'Loading image...';
            supabase.storage.from('chat-files').createSignedUrl(msg.file_url, 3600).then(({data}) => {
                if (data && data.signedUrl) {
                    img.src = data.signedUrl;
                    img.onclick = () => window.open(data.signedUrl, '_blank');
                } else {
                    img.alt = 'Image not available';
                }
            });
          }
        } else {
          const isAdmin = msg.sender === 'admin';
          const fileCard = document.createElement('div');
          fileCard.style.display = 'flex';
          fileCard.style.alignItems = 'center';
          fileCard.style.gap = '8px';
          fileCard.style.padding = '8px';
          fileCard.style.background = isAdmin ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)';
          fileCard.style.borderRadius = '6px';
          fileCard.style.marginBottom = msg.message ? '8px' : '0';

          const fileIcon = document.createElement('span');
          fileIcon.textContent = '📄';
          fileCard.appendChild(fileIcon);

          const fileNameSpan = document.createElement('span');
          fileNameSpan.textContent = msg.file_name || 'Download File';
          fileNameSpan.style.flex = '1';
          fileNameSpan.style.wordBreak = 'break-all';
          fileNameSpan.style.fontSize = '0.85rem';
          fileCard.appendChild(fileNameSpan);

          const downloadBtn = document.createElement('a');
          downloadBtn.textContent = 'Download';
          downloadBtn.style.color = isAdmin ? '#fff' : 'var(--accent-blue)';
          downloadBtn.style.textDecoration = 'none';
          downloadBtn.style.fontWeight = 'bold';
          downloadBtn.style.fontSize = '0.8rem';
          downloadBtn.style.cursor = 'pointer';
          fileCard.appendChild(downloadBtn);
          div.appendChild(fileCard);

          if (msg.file_url.startsWith('http')) {
            downloadBtn.href = msg.file_url;
            downloadBtn.target = "_blank";
            downloadBtn.setAttribute('download', msg.file_name || 'download');
          } else {
            supabase.storage.from('chat-files').createSignedUrl(msg.file_url, 3600).then(({data}) => {
                if (data && data.signedUrl) {
                    downloadBtn.href = data.signedUrl;
                    downloadBtn.target = "_blank";
                    downloadBtn.setAttribute('download', msg.file_name || 'download');
                }
            });
          }
        }
      }
      
      if (msg.message) {
        const content = document.createElement("span");
        content.textContent = msg.message;
        div.appendChild(content);
      }

      adminMessagesDiv.appendChild(div);
    });

    adminMessagesDiv.scrollTop = adminMessagesDiv.scrollHeight;
  }

  async function markMessagesRead(userId) {
    try {
      await supabase
        .from("messages")
        .update({ is_read: true })
        .eq("user_id", userId)
        .eq("sender", "user")
        .eq("is_read", false);
    } catch (err) {
      console.error("Mark messages read error:", err);
    }
  }

  async function sendReply() {
    const text = adminInput?.value.trim();
    if (!text && !adminSelectedFile) return;
    if (!selectedUserId) return;

    if (adminSendBtn) adminSendBtn.disabled = true;
    if (adminInput) adminInput.disabled = true;
    if (adminAttachBtn) adminAttachBtn.disabled = true;

    let fileUrl = null;
    let fileType = null;
    let fileName = null;

    try {
      if (adminSelectedFile) {
        const fileExt = adminSelectedFile.name.split('.').pop();
        const uniqueFileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `uploads/${uniqueFileName}`;
        
        const { data, error } = await supabase.storage
          .from('chat-files')
          .upload(filePath, adminSelectedFile);

        if (error) throw error;

        fileUrl = filePath;
        fileType = adminSelectedFile.type;
        fileName = adminSelectedFile.name;
      }

    const { error } = await supabase
      .from("messages")
        .insert([{ 
          user_id: selectedUserId, 
          sender: "admin", 
          message: text, 
          is_read: false,
          file_url: fileUrl,
          file_type: fileType,
          file_name: fileName
        }]);

    if (error) {
      console.error("Reply error:", error);
        alert("Failed to send reply.");
      return;
    }

      if (adminInput) adminInput.value = "";
      adminSelectedFile = null;
      if (adminFileInput) adminFileInput.value = "";
      if (adminFileIndicator) adminFileIndicator.style.display = "none";
      
      await loadMessages(selectedUserId);
      await loadUsers();
    } catch (err) {
      console.error("Error sending reply:", err);
      alert("Failed to send reply. Please try again.");
    } finally {
      if (adminSendBtn) adminSendBtn.disabled = false;
      if (adminInput) {
        adminInput.disabled = false;
        adminInput.focus();
      }
      if (adminAttachBtn) adminAttachBtn.disabled = false;
    }
  }

  adminSendBtn?.addEventListener("click", sendReply);
  adminInput?.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); sendReply(); } });

  /* =========================
     REALTIME UPDATES
  ========================== */
  supabase
    .channel("admin-chat")
    .on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "messages" },
      async payload => {
        const msg = payload.new;
        if (msg.user_id === selectedUserId) {
          await loadMessages(selectedUserId);
          await markMessagesRead(selectedUserId);
        }
        await loadUsers();
      }
    )
    .subscribe();

  /* =========================
     INIT
  ========================== */
  fetchTransactions();
  loadUsers();

  /* =========================
     SUPPORT REQUESTS SYSTEM
  ========================== */
  async function initSupportPanel() {
    // Dynamically create support panel to reuse existing CSS classes securely
    const supportPanel = document.createElement('section');
    supportPanel.className = 'transactions-panel';
    supportPanel.id = 'section-support';
    supportPanel.style.marginTop = '24px';
    supportPanel.style.scrollMarginTop = '120px';
    supportPanel.innerHTML = `
      <div class="transactions-header">
        <h2>Support Requests</h2>
      </div>
      <div class="transactions-table-container">
        <table class="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Email</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody id="supportTableBody">
            <tr><td colspan="4" style="text-align:center;">Loading support requests...</td></tr>
          </tbody>
        </table>
      </div>
    `;
    
    // Safely inject below the main grid
    const mainGrid = document.querySelector('.admin-main-grid');
    if (mainGrid && mainGrid.parentNode) {
      mainGrid.parentNode.insertBefore(supportPanel, mainGrid.nextSibling);
    } else {
      document.body.appendChild(supportPanel);
    }

    await fetchSupportRequests();
  }

  async function fetchSupportRequests() {
    const supportBody = document.getElementById('supportTableBody');
    if (!supportBody) return;

    try {
      const { data, error } = await supabase
        .from('support')
        .select('name, email, description, created_at')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (!data || data.length === 0) {
        supportBody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No support requests found.</td></tr>';
        return;
      }

      supportBody.innerHTML = '';
      data.forEach(req => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td data-label="Date">${new Date(req.created_at).toLocaleString()}</td>
          <td data-label="Name">${escapeHtml(req.name || '-')}</td>
          <td data-label="Email">${escapeHtml(req.email || '-')}</td>
          <td data-label="Description" style="white-space: normal; line-height: 1.45;">${escapeHtml(req.description || '-')}</td>
        `;
        supportBody.appendChild(row);
      });
    } catch (err) {
      console.error("Fetch support error:", err);
      supportBody.innerHTML = '<tr><td colspan="4" style="text-align:center; color: var(--accent-red);">Failed to load support requests</td></tr>';
    }
  }

  initSupportPanel();

});