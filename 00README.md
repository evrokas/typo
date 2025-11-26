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





2. HTML Textarea Usage Rules
A. Basic Textarea Structure
html

<!-- ✅ DO - Use proper textarea structure -->
<div class="form-group">
  <label class="form-label" for="patient-notes">Clinical Notes</label>
  <textarea 
    id="patient-notes" 
    class="textarea-field" 
    placeholder="Enter patient assessment, observations, and treatment notes..."
    rows="4"
  ></textarea>
</div>

<!-- ✅ DO - With character counter -->
<div class="form-group">
  <label class="form-label" for="summary">Case Summary</label>
  <textarea 
    id="summary" 
    class="textarea-field" 
    placeholder="Brief case summary..."
    maxlength="500"
  ></textarea>
  <span class="textarea-counter">0/500 characters</span>
</div>

<!-- ❌ DON'T - Avoid inline styles and missing labels -->
<textarea style="width: 100%; height: 100px;"></textarea>

B. Textarea Variants
html

<!-- Medical Notes Textarea -->
<div class="form-group">
  <label class="form-label" for="medical-notes">Medical Notes</label>
  <textarea 
    id="medical-notes" 
    class="textarea-field textarea-field--medical" 
    placeholder="SOAP notes, medical observations..."
    rows="6"
  ></textarea>
</div>

<!-- Compact Textarea -->
<div class="form-group">
  <label class="form-label" for="short-notes">Brief Notes</label>
  <textarea 
    id="short-notes" 
    class="textarea-field textarea-field--compact" 
    placeholder="Short notes..."
  ></textarea>
</div>

<!-- Large Textarea -->
<div class="form-group">
  <label class="form-label" for="detailed-notes">Detailed Assessment</label>
  <textarea 
    id="detailed-notes" 
    class="textarea-field textarea-field--large" 
    placeholder="Comprehensive patient assessment..."
    rows="8"
  ></textarea>
</div>

C. Textarea States
html

<!-- Error State -->
<div class="form-group">
  <label class="form-label" for="diagnosis">Diagnosis</label>
  <textarea 
    id="diagnosis" 
    class="textarea-field textarea-field--error" 
    placeholder="Enter diagnosis..."
    required
  ></textarea>
  <p class="caption" style="color: var(--color-error-500);">This field is required</p>
</div>

<!-- Success State -->
<div class="form-group">
  <label class="form-label" for="treatment-plan">Treatment Plan</label>
  <textarea 
    id="treatment-plan" 
    class="textarea-field textarea-field--success" 
    placeholder="Treatment plan details..."
  >Completed and reviewed with patient.</textarea>
</div>

<!-- Disabled State -->
<div class="form-group">
  <label class="form-label" for="archived-notes">Archived Notes</label>
  <textarea 
    id="archived-notes" 
    class="textarea-field" 
    disabled
  >This patient record has been archived and cannot be modified.</textarea>
</div>

<!-- Readonly State -->
<div class="form-group">
  <label class="form-label" for="previous-notes">Previous Visit Notes</label>
  <textarea 
    id="previous-notes" 
    class="textarea-field textarea-field--readonly" 
    readonly
  >Patient presented with mild symptoms. Prescribed medication and scheduled follow-up.</textarea>
</div>

D. Resize Variants
html

<!-- No Resize -->
<textarea class="textarea-field textarea-field--resize-none">Cannot be resized</textarea>

<!-- Horizontal Only -->
<textarea class="textarea-field textarea-field--resize-horizontal">Horizontal resize only</textarea>

<!-- Vertical Only (default) -->
<textarea class="textarea-field textarea-field--resize-vertical">Vertical resize only</textarea>

<!-- Both Directions -->
<textarea class="textarea-field textarea-field--resize-both">Resize both directions</textarea>

3. Demo HTML Section

