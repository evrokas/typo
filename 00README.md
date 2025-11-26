2. HTML Table Usage Rules
A. Basic Table Structure
html

<!-- ✅ DO - Use proper table structure -->
<div class="table-container">
  <table class="table">
    <thead class="table__header">
      <tr>
        <th class="table__header-cell">Patient ID</th>
        <th class="table__header-cell">Full Name</th>
        <th class="table__header-cell">Status</th>
        <th class="table__header-cell">Last Visit</th>
        <th class="table__header-cell table__header-cell--center">Actions</th>
      </tr>
    </thead>
    <tbody class="table__body">
      <tr class="table__row">
        <td class="table__cell">P-12345</td>
        <td class="table__cell">John Smith</td>
        <td class="table__cell">
          <span class="status-badge status-stable">Stable</span>
        </td>
        <td class="table__cell">Feb 12, 2024</td>
        <td class="table__cell table__cell--center">
          <div class="table-actions">
            <button class="table-action table-action--view">👁️ View</button>
            <button class="table-action table-action--edit">✏️ Edit</button>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>

<!-- ❌ DON'T - Avoid inline styles and missing semantic structure -->
<table style="width: 100%; border: 1px solid black;">
  <tr>
    <td>Patient Data</td>
  </tr>
</table>

B. Table Variants
html

<!-- Striped Table -->
<table class="table table--striped">
  <!-- table content -->
</table>

<!-- Bordered Table -->
<table class="table table--bordered">
  <!-- table content -->
</table>

<!-- Compact Table -->
<table class="table table--compact">
  <!-- table content -->
</table>

<!-- Medical Data Table -->
<table class="table table--medical">
  <!-- table content -->
</table>

C. Row States
html

<!-- Critical Patient Row -->
<tr class="table__row table__row--critical">
  <td class="table__cell">
    <div class="table-status">
      <span class="status-indicator status-indicator--critical"></span>
      P-67890
    </div>
  </td>
  <td class="table__cell">Sarah Johnson</td>
  <td class="table__cell">
    <span class="status-badge status-critical">Critical</span>
  </td>
  <td class="table__cell">Just now</td>
</tr>

<!-- Serious Condition Row -->
<tr class="table__row table__row--serious">
  <td class="table__cell">
    <div class="table-status">
      <span class="status-indicator status-indicator--serious"></span>
      P-54321
    </div>
  </td>
  <td class="table__cell">Mike Wilson</td>
  <td class="table__cell">
    <span class="status-badge status-serious">Serious</span>
  </td>
  <td class="table__cell">2 hours ago</td>
</tr>
