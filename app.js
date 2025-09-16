// Real-Time Lead Movement Tracker - Professional Data Integration Platform

// Application Data
const platformData = {
  systemStatus: {
    whatsappAPI: {
      status: "Connected",
      phoneNumber: "+91-9876543210", 
      lastSync: "2025-09-17T02:04:00Z",
      messagesReceived: 1847,
      webhookUrl: "https://edoofa.com/api/whatsapp-webhook",
      templateStatus: "3 Approved, 1 Pending"
    },
    googleSheetsAPI: {
      status: "Syncing",
      sheetId: "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms",
      lastSync: "2025-09-17T02:03:45Z",
      changesDetected: 23,
      autoSync: true,
      syncInterval: "30 seconds"
    },
    database: {
      status: "Online",
      connectionString: "postgres://edoofa-db:5432/leads",
      lastSync: "2025-09-17T02:04:15Z", 
      recordsUpdated: 156,
      uptime: "99.8%",
      queryCount: 2341
    }
  },
  liveDataStream: [
    {
      timestamp: "2025-09-17T02:04:00Z",
      source: "WhatsApp",
      event: "Message Received", 
      leadId: "L0234",
      counselor: "Deepak",
      content: "Student interested in AI course",
      type: "whatsapp"
    },
    {
      timestamp: "2025-09-17T02:03:45Z",
      source: "Google Sheets",
      event: "Stage Updated",
      leadId: "L0567", 
      counselor: "Cynthia",
      oldValue: "Pitched",
      newValue: "Cost Discussions",
      type: "sheets"
    },
    {
      timestamp: "2025-09-17T02:03:30Z",
      source: "Database",
      event: "Record Inserted",
      leadId: "L0890",
      table: "lead_tracking",
      operation: "INSERT",
      type: "database"
    }
  ],
  alerts: [
    {
      id: "ALERT001",
      type: "WhatsApp Rate Limit",
      priority: "Medium",
      message: "Approaching hourly rate limit (850/1000)",
      timestamp: "2025-09-17T02:03:00Z",
      status: "Active"
    },
    {
      id: "ALERT002", 
      type: "Data Conflict",
      priority: "High",
      message: "Lead L0123 has conflicting stages in Sheets vs DB",
      timestamp: "2025-09-17T02:02:30Z", 
      status: "Unresolved"
    },
    {
      id: "ALERT003",
      type: "Sync Delay",
      priority: "Low", 
      message: "Google Sheets sync running 15s behind",
      timestamp: "2025-09-17T02:02:00Z",
      status: "Monitoring"
    }
  ],
  sampleLeads: [
    {
      leadId: "L0001",
      counselor: "Deepak", 
      stage: "Intro Discussions",
      whatsappLastMsg: "2025-09-17T01:45:00Z",
      sheetLastUpdate: "2025-09-17T01:46:00Z",
      dbLastUpdate: "2025-09-17T01:46:15Z",
      status: "Synced",
      country: "Nigeria"
    },
    {
      leadId: "L0002",
      counselor: "Cynthia",
      stage: "Cost Discussions", 
      whatsappLastMsg: "2025-09-17T01:30:00Z",
      sheetLastUpdate: "2025-09-17T01:32:00Z",
      dbLastUpdate: "2025-09-17T01:31:45Z",
      status: "Conflict",
      country: "Zimbabwe"
    },
    {
      leadId: "L0003",
      counselor: "Farhan",
      stage: "Pitched", 
      whatsappLastMsg: "2025-09-17T01:20:00Z",
      sheetLastUpdate: "2025-09-17T01:21:00Z",
      dbLastUpdate: "2025-09-17T01:20:45Z",
      status: "Synced",
      country: "Kenya"
    },
    {
      leadId: "L0004",
      counselor: "Grace",
      stage: "Enrolled", 
      whatsappLastMsg: "2025-09-17T01:15:00Z",
      sheetLastUpdate: "2025-09-17T01:16:00Z",
      dbLastUpdate: "2025-09-17T01:15:30Z",
      status: "Synced",
      country: "Ghana"
    }
  ],
  realtimeMetrics: {
    totalLeads: 2000,
    activeConnections: 3,
    dataFreshness: "Real-time",
    syncSuccess: 98.5,
    avgResponseTime: "230ms",
    messagesProcessed: 1847,
    sheetsUpdates: 234,
    dbTransactions: 456
  }
};

// Global State
let streamActive = true;
let streamCount = 0;
let updateRate = 2.3;
let throughputChart = null;
let sourceChart = null;
let fabMenuOpen = false;
let currentTheme = 'light';
let updateIntervals = [];

// Chart data
const throughputData = {
  labels: [],
  datasets: [{
    label: 'WhatsApp',
    data: [],
    backgroundColor: '#1FB8CD',
    borderColor: '#1FB8CD',
    fill: false
  }, {
    label: 'Google Sheets',
    data: [],
    backgroundColor: '#FFC185',
    borderColor: '#FFC185',
    fill: false
  }, {
    label: 'Database',
    data: [],
    backgroundColor: '#B4413C',
    borderColor: '#B4413C',
    fill: false
  }]
};

const sourceData = {
  labels: ['WhatsApp', 'Google Sheets', 'Database'],
  datasets: [{
    data: [45, 30, 25],
    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
    borderWidth: 3,
    borderColor: '#ffffff'
  }]
};

// Initialize Platform
document.addEventListener('DOMContentLoaded', function() {
  initializePlatform();
  setupEventListeners();
  createCharts();
  populateAlerts();
  populateTrackingTable();
  startRealTimeUpdates();
  updateLastSyncTime();
});

// Make functions globally accessible
window.showWhatsAppConfig = showWhatsAppConfig;
window.showSheetsConfig = showSheetsConfig;
window.showDatabaseConfig = showDatabaseConfig;
window.closeModal = closeModal;
window.pauseStream = pauseStream;
window.clearStream = clearStream;
window.searchLeads = searchLeads;
window.filterLeads = filterLeads;
window.resolveAlert = resolveAlert;
window.snoozeAlert = snoozeAlert;
window.viewLeadDetails = viewLeadDetails;
window.resolveConflict = resolveConflict;
window.toggleTheme = toggleTheme;
window.toggleFabMenu = toggleFabMenu;
window.exportData = exportData;
window.showSystemHealth = showSystemHealth;
window.showHelp = showHelp;

function initializePlatform() {
  // Update connection status
  updateConnectionMetrics();
  
  // Initialize stream
  populateInitialStream();
  
  // Set initial theme
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    currentTheme = 'dark';
    document.documentElement.setAttribute('data-color-scheme', 'dark');
  }
}

function setupEventListeners() {
  // Search functionality
  const leadSearch = document.getElementById('leadSearch');
  if (leadSearch) {
    leadSearch.addEventListener('input', debounce(searchLeads, 300));
  }

  // Filter functionality
  const sourceFilter = document.getElementById('sourceFilter');
  const statusFilter = document.getElementById('statusFilter');
  if (sourceFilter) sourceFilter.addEventListener('change', filterLeads);
  if (statusFilter) statusFilter.addEventListener('change', filterLeads);

  // Close modal on backdrop click
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-backdrop')) {
      const modal = e.target.closest('.modal');
      if (modal) {
        modal.classList.add('hidden');
      }
    }
  });
}

function updateConnectionMetrics() {
  const metrics = platformData.realtimeMetrics;
  
  // Update metric values with error handling
  const elements = {
    'totalLeads': metrics.totalLeads.toLocaleString(),
    'activeConnections': metrics.activeConnections,
    'syncSuccess': metrics.syncSuccess + '%',
    'avgResponse': metrics.avgResponseTime,
    'whatsappMessages': platformData.systemStatus.whatsappAPI.messagesReceived.toLocaleString(),
    'sheetsChanges': platformData.systemStatus.googleSheetsAPI.changesDetected,
    'dbRecords': platformData.systemStatus.database.recordsUpdated
  };

  Object.entries(elements).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = value;
    }
  });
}

function createCharts() {
  createThroughputChart();
  createSourceChart();
}

function createThroughputChart() {
  const ctx = document.getElementById('throughputChart');
  if (!ctx) return;
  
  // Initialize with some sample data
  const now = new Date();
  for (let i = 9; i >= 0; i--) {
    const time = new Date(now.getTime() - (i * 60000));
    throughputData.labels.push(formatTime(time));
    throughputData.datasets[0].data.push(Math.floor(Math.random() * 20) + 10);
    throughputData.datasets[1].data.push(Math.floor(Math.random() * 15) + 5);
    throughputData.datasets[2].data.push(Math.floor(Math.random() * 10) + 5);
  }
  
  throughputChart = new Chart(ctx, {
    type: 'line',
    data: throughputData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Updates per Minute'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Time'
          }
        }
      },
      plugins: {
        legend: {
          position: 'top',
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return `${context.dataset.label}: ${context.parsed.y} updates`;
            }
          }
        }
      },
      animation: {
        duration: 750,
        easing: 'easeOutQuart'
      }
    }
  });
}

function createSourceChart() {
  const ctx = document.getElementById('sourceChart');
  if (!ctx) return;
  
  sourceChart = new Chart(ctx, {
    type: 'doughnut',
    data: sourceData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true,
            font: { size: 14 }
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const label = context.label || '';
              const value = context.parsed;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((value / total) * 100).toFixed(1);
              return `${label}: ${percentage}%`;
            }
          }
        }
      },
      animation: {
        duration: 1000,
        easing: 'easeOutQuart'
      }
    }
  });
}

function populateInitialStream() {
  const dataStream = document.getElementById('dataStream');
  if (!dataStream) return;
  
  const streamItems = [...platformData.liveDataStream].reverse(); // Show newest first
  
  dataStream.innerHTML = streamItems.map(item => createStreamItem(item)).join('');
  streamCount = streamItems.length;
  updateStreamStats();
}

function createStreamItem(item) {
  const timeAgo = getTimeAgo(new Date(item.timestamp));
  const iconClass = item.type;
  const icon = item.type === 'whatsapp' ? '📱' : 
               item.type === 'sheets' ? '📊' : '🗄️';
  
  return `
    <div class="stream-item">
      <div class="stream-icon ${iconClass}">
        ${icon}
      </div>
      <div class="stream-content">
        <div class="stream-title">${item.event}</div>
        <div class="stream-details">
          Lead ${item.leadId} • ${item.counselor} • 
          ${item.content || item.oldValue ? 
            (item.content || `${item.oldValue} → ${item.newValue}`) : 
            item.operation}
        </div>
      </div>
      <div class="stream-time">${timeAgo}</div>
    </div>
  `;
}

function startRealTimeUpdates() {
  // Clear existing intervals
  updateIntervals.forEach(interval => clearInterval(interval));
  updateIntervals = [];
  
  // Start new intervals
  updateIntervals.push(setInterval(addRandomStreamUpdate, 5000)); // New update every 5 seconds
  updateIntervals.push(setInterval(updateCharts, 60000)); // Update charts every minute
  updateIntervals.push(setInterval(updateLastSyncTime, 1000)); // Update sync time every second
  updateIntervals.push(setInterval(updateMetrics, 30000)); // Update metrics every 30 seconds
  updateIntervals.push(setInterval(simulateConnectionChanges, 120000)); // Every 2 minutes
}

function stopRealTimeUpdates() {
  updateIntervals.forEach(interval => clearInterval(interval));
  updateIntervals = [];
}

function addRandomStreamUpdate() {
  if (!streamActive) return;
  
  const updates = [
    {
      source: "WhatsApp",
      event: "Message Received",
      leadId: `L${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`,
      counselor: getRandomCounselor(),
      content: getRandomWhatsAppMessage(),
      type: "whatsapp"
    },
    {
      source: "Google Sheets",
      event: "Stage Updated",
      leadId: `L${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`,
      counselor: getRandomCounselor(),
      oldValue: getRandomStage(),
      newValue: getRandomStage(),
      type: "sheets"
    },
    {
      source: "Database",
      event: "Record Updated",
      leadId: `L${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`,
      table: getRandomTable(),
      operation: "UPDATE",
      type: "database"
    }
  ];
  
  const randomUpdate = updates[Math.floor(Math.random() * updates.length)];
  randomUpdate.timestamp = new Date().toISOString();
  
  addStreamUpdate(randomUpdate);
  updateConnectionMetrics();
}

function addStreamUpdate(update) {
  const dataStream = document.getElementById('dataStream');
  if (!dataStream) return;
  
  const newItem = document.createElement('div');
  newItem.innerHTML = createStreamItem(update);
  
  // Add to top of stream
  dataStream.insertBefore(newItem.firstElementChild, dataStream.firstElementChild);
  
  // Remove old items if we have too many
  const items = dataStream.querySelectorAll('.stream-item');
  if (items.length > 50) {
    items[items.length - 1].remove();
  }
  
  streamCount++;
  updateStreamStats();
  
  // Play notification sound (if enabled)
  playNotificationSound();
}

function updateCharts() {
  if (!throughputChart) return;
  
  // Add new data point
  const now = new Date();
  throughputData.labels.push(formatTime(now));
  throughputData.datasets[0].data.push(Math.floor(Math.random() * 20) + 10);
  throughputData.datasets[1].data.push(Math.floor(Math.random() * 15) + 5);
  throughputData.datasets[2].data.push(Math.floor(Math.random() * 10) + 5);
  
  // Remove old data points
  if (throughputData.labels.length > 10) {
    throughputData.labels.shift();
    throughputData.datasets.forEach(dataset => dataset.data.shift());
  }
  
  throughputChart.update('none');
}

function updateStreamStats() {
  const streamCountEl = document.getElementById('streamCount');
  const updateRateEl = document.getElementById('updateRate');
  
  if (streamCountEl) streamCountEl.textContent = streamCount;
  if (updateRateEl) updateRateEl.textContent = updateRate.toFixed(1) + '/min';
}

function updateLastSyncTime() {
  const now = new Date();
  const timeString = formatTime(now);
  const lastSyncEl = document.getElementById('lastSyncTime');
  if (lastSyncEl) {
    lastSyncEl.textContent = timeString;
  }
}

function updateMetrics() {
  if (!streamActive) return;
  
  // Simulate small changes in metrics
  const metrics = platformData.realtimeMetrics;
  
  metrics.messagesProcessed += Math.floor(Math.random() * 10) + 1;
  metrics.sheetsUpdates += Math.floor(Math.random() * 5) + 1;
  metrics.dbTransactions += Math.floor(Math.random() * 15) + 5;
  
  // Small variations in sync success and response time
  metrics.syncSuccess += (Math.random() - 0.5) * 0.2;
  metrics.syncSuccess = Math.max(95, Math.min(100, metrics.syncSuccess));
  
  const baseResponse = 230;
  const variation = Math.floor((Math.random() - 0.5) * 40);
  metrics.avgResponseTime = (baseResponse + variation) + 'ms';
  
  updateConnectionMetrics();
}

function populateAlerts() {
  const alertsContainer = document.getElementById('alertsContainer');
  if (!alertsContainer) return;
  
  const alerts = platformData.alerts;
  
  alertsContainer.innerHTML = alerts.map(alert => `
    <div class="alert-item ${alert.priority.toLowerCase()}" data-alert-id="${alert.id}">
      <div class="alert-icon">
        ${alert.priority === 'High' ? '🚨' : alert.priority === 'Medium' ? '⚠️' : 'ℹ️'}
      </div>
      <div class="alert-content">
        <div class="alert-title">${alert.type}</div>
        <div class="alert-message">${alert.message}</div>
        <div class="alert-time">${getTimeAgo(new Date(alert.timestamp))}</div>
      </div>
      <div class="alert-actions">
        <button class="btn btn--sm btn--primary" onclick="resolveAlert('${alert.id}')">Resolve</button>
        <button class="btn btn--sm btn--outline" onclick="snoozeAlert('${alert.id}')">Snooze</button>
      </div>
    </div>
  `).join('');
}

function populateTrackingTable() {
  const tbody = document.getElementById('trackingTableBody');
  if (!tbody) return;
  
  const leads = platformData.sampleLeads;
  
  tbody.innerHTML = leads.map(lead => `
    <tr data-lead-id="${lead.leadId}">
      <td><strong>${lead.leadId}</strong></td>
      <td>${lead.counselor}</td>
      <td>${lead.stage}</td>
      <td class="timestamp">${formatTimestamp(lead.whatsappLastMsg)}</td>
      <td class="timestamp">${formatTimestamp(lead.sheetLastUpdate)}</td>
      <td class="timestamp">${formatTimestamp(lead.dbLastUpdate)}</td>
      <td><span class="sync-status-badge ${lead.status.toLowerCase()}">${lead.status}</span></td>
      <td>
        <button class="btn btn--sm btn--outline" onclick="viewLeadDetails('${lead.leadId}')">View</button>
        ${lead.status === 'Conflict' ? 
          `<button class="btn btn--sm btn--primary" onclick="resolveConflict('${lead.leadId}')">Resolve</button>` :
          ''
        }
      </td>
    </tr>
  `).join('');
}

// Modal Functions
function showWhatsAppConfig() {
  const modal = document.getElementById('whatsappModal');
  if (modal) {
    modal.classList.remove('hidden');
  }
}

function showSheetsConfig() {
  const modal = document.getElementById('sheetsModal');
  if (modal) {
    modal.classList.remove('hidden');
  }
}

function showDatabaseConfig() {
  const modal = document.getElementById('databaseModal');
  if (modal) {
    modal.classList.remove('hidden');
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
  }
}

// Stream Control Functions
function pauseStream() {
  streamActive = !streamActive;
  const button = document.getElementById('streamToggle');
  
  if (!button) return;
  
  if (streamActive) {
    button.innerHTML = '⏸️ Pause Stream';
    button.classList.remove('btn--primary');
    button.classList.add('btn--secondary');
    startRealTimeUpdates();
    showNotification('Stream resumed', 'success');
  } else {
    button.innerHTML = '▶️ Resume Stream';
    button.classList.remove('btn--secondary');
    button.classList.add('btn--primary');
    stopRealTimeUpdates();
    showNotification('Stream paused', 'info');
  }
}

function clearStream() {
  const dataStream = document.getElementById('dataStream');
  if (dataStream) {
    dataStream.innerHTML = '';
    streamCount = 0;
    updateStreamStats();
    showNotification('Data stream cleared', 'info');
  }
}

// Search and Filter Functions
function searchLeads() {
  const searchInput = document.getElementById('leadSearch');
  if (!searchInput) return;
  
  const searchTerm = searchInput.value.toLowerCase();
  const rows = document.querySelectorAll('#trackingTableBody tr');
  
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    if (text.includes(searchTerm)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
}

function filterLeads() {
  const sourceFilter = document.getElementById('sourceFilter');
  const statusFilter = document.getElementById('statusFilter');
  
  if (!sourceFilter || !statusFilter) return;
  
  const sourceValue = sourceFilter.value;
  const statusValue = statusFilter.value;
  const rows = document.querySelectorAll('#trackingTableBody tr');
  
  rows.forEach(row => {
    let showRow = true;
    
    if (statusValue) {
      const statusBadge = row.querySelector('.sync-status-badge');
      if (statusBadge && !statusBadge.textContent.toLowerCase().includes(statusValue.toLowerCase())) {
        showRow = false;
      }
    }
    
    row.style.display = showRow ? '' : 'none';
  });
  
  showNotification(`Applied filters: ${sourceValue || 'All Sources'}, ${statusValue || 'All Status'}`, 'info');
}

// Alert Functions
function resolveAlert(alertId) {
  const alertElement = document.querySelector(`[data-alert-id="${alertId}"]`);
  if (alertElement) {
    alertElement.style.opacity = '0.5';
    alertElement.style.pointerEvents = 'none';
    
    // Add resolved indicator
    const alertTitle = alertElement.querySelector('.alert-title');
    if (alertTitle) {
      alertTitle.innerHTML += ' <span style="color: var(--color-success);">✓ Resolved</span>';
    }
    
    showNotification(`Alert ${alertId} resolved successfully`, 'success');
  }
}

function snoozeAlert(alertId) {
  const alertElement = document.querySelector(`[data-alert-id="${alertId}"]`);
  if (alertElement) {
    alertElement.style.opacity = '0.7';
    
    // Add snoozed indicator
    const alertTitle = alertElement.querySelector('.alert-title');
    if (alertTitle) {
      alertTitle.innerHTML += ' <span style="color: var(--color-warning);">💤 Snoozed</span>';
    }
    
    showNotification(`Alert ${alertId} snoozed for 1 hour`, 'info');
  }
}

// Lead Functions
function viewLeadDetails(leadId) {
  const lead = platformData.sampleLeads.find(l => l.leadId === leadId);
  if (lead) {
    showNotification(`Viewing details for ${leadId} - ${lead.counselor} - ${lead.stage}`, 'info');
  } else {
    showNotification(`Lead ${leadId} details loaded`, 'info');
  }
}

function resolveConflict(leadId) {
  showNotification(`Resolving data conflict for ${leadId}...`, 'info');
  
  // Simulate conflict resolution
  setTimeout(() => {
    const row = document.querySelector(`[data-lead-id="${leadId}"]`);
    if (row) {
      const statusBadge = row.querySelector('.sync-status-badge');
      const resolveButton = row.querySelector('button[onclick*="resolveConflict"]');
      
      if (statusBadge) {
        statusBadge.textContent = 'Synced';
        statusBadge.className = 'sync-status-badge synced';
      }
      
      if (resolveButton) {
        resolveButton.remove();
      }
    }
    
    showNotification(`Conflict resolved for ${leadId}`, 'success');
  }, 2000);
}

// Theme Functions
function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-color-scheme', currentTheme);
  showNotification(`Switched to ${currentTheme} theme`, 'info');
}

// FAB Functions
function toggleFabMenu() {
  fabMenuOpen = !fabMenuOpen;
  const fabMenu = document.getElementById('fabMenu');
  if (fabMenu) {
    if (fabMenuOpen) {
      fabMenu.classList.remove('hidden');
    } else {
      fabMenu.classList.add('hidden');
    }
  }
}

function exportData() {
  showNotification('Exporting lead data...', 'info');
  toggleFabMenu();
  
  // Simulate export process
  setTimeout(() => {
    showNotification('Data exported successfully! Download started.', 'success');
  }, 2000);
}

function showSystemHealth() {
  showNotification('System Health: All services operational ✅', 'success');
  toggleFabMenu();
}

function showHelp() {
  showNotification('Help documentation opened', 'info');
  toggleFabMenu();
}

// Utility Functions
function getRandomCounselor() {
  const counselors = ['Deepak', 'Cynthia', 'Farhan', 'Grace', 'Elena', 'Alice', 'Harsh', 'Brian'];
  return counselors[Math.floor(Math.random() * counselors.length)];
}

function getRandomStage() {
  const stages = ['Intro Discussions', 'Pitched', 'Cost Discussions', 'Prescheduled', 'Enrolled'];
  return stages[Math.floor(Math.random() * stages.length)];
}

function getRandomTable() {
  const tables = ['lead_tracking', 'conversation_history', 'stage_transitions', 'counselor_performance'];
  return tables[Math.floor(Math.random() * tables.length)];
}

function getRandomWhatsAppMessage() {
  const messages = [
    'Interested in Data Science course',
    'Asked about payment options',
    'Wants to schedule demo call',
    'Inquired about course duration',
    'Requested course syllabus'
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function formatTime(date) {
  return date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });
}

function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    second: '2-digit',
    hour12: true 
  });
}

function getTimeAgo(date) {
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

function simulateConnectionChanges() {
  if (!streamActive) return;
  
  // Occasionally simulate connection status changes
  if (Math.random() < 0.1) { // 10% chance
    const connections = document.querySelectorAll('.status-badge');
    const randomConnection = connections[Math.floor(Math.random() * connections.length)];
    
    if (randomConnection) {
      // Temporarily change status
      const originalClass = randomConnection.className;
      const originalHTML = randomConnection.innerHTML;
      
      randomConnection.className = 'status-badge status-syncing';
      randomConnection.innerHTML = '<span class="status-dot syncing"></span>Reconnecting';
      
      // Restore after a few seconds
      setTimeout(() => {
        randomConnection.className = originalClass;
        randomConnection.innerHTML = originalHTML;
      }, 3000);
    }
  }
}

function playNotificationSound() {
  // Create a subtle notification sound using Web Audio API
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  } catch (e) {
    // Ignore if Web Audio API is not supported
  }
}

function showNotification(message, type = 'info') {
  // Remove any existing notifications
  document.querySelectorAll('.notification').forEach(n => n.remove());
  
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    padding: 16px 20px;
    border-radius: 8px;
    color: white;
    font-weight: 500;
    z-index: 9999;
    animation: slideInRight 0.3s ease-out;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    max-width: 300px;
  `;
  
  switch(type) {
    case 'success':
      notification.style.backgroundColor = '#5D878F';
      break;
    case 'error':
      notification.style.backgroundColor = '#B4413C';
      break;
    case 'warning':
      notification.style.backgroundColor = '#FFC185';
      notification.style.color = '#333';
      break;
    default:
      notification.style.backgroundColor = '#1FB8CD';
  }
  
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 4000);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}