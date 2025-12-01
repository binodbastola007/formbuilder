# Multipage Form with Required Field Validation

## What's New

Your form builder now supports **multipage forms with page breaks** and **required field validation**. Here's what has been implemented:

### 1. **Page Break Feature**
- **Add Page Breaks**: Click the purple "Page Break" button in the toolbar to split your form into multiple pages
- **Visual Indicator**: Page breaks are displayed as purple highlighted sections in the form builder
- **Form Navigation**: Users can navigate between pages using "Previous" and "Next" buttons in the dynamic form viewer

### 2. **Required Fields**
- **Mark Fields as Required**: Each field (except page breaks) has a "Required field" checkbox toggle
- **Visual Indicators**: Required fields show a red asterisk (*) in the form viewer
- **Form Validation**:
  - Users cannot proceed to the next page if they don't fill required fields on the current page
  - Error messages appear in red below each field that fails validation
  - Form will not submit until ALL required fields across ALL pages are filled

### 3. **Form Submission Behavior**
- **Page Navigation**: The "Next" button only validates current page's required fields
- **Final Submission**: Only when clicking "Submit" on the last page, all form data is collected and validated
- **Complete Validation**: All required fields across all pages must be filled before final submission

---

## How to Use

### Form Builder (Form Creation)

1. **Add Fields**:
   - Click any field type button (Text, Textarea, Checkbox Group, Radio Group, Select Dropdown)
   - Edit the field label
   - Add options for dropdown/checkbox/radio fields
   - Mark as "Required field" if needed

2. **Add Page Breaks**:
   - Click the purple "Page Break" button to insert a page break
   - Drag fields and page breaks to reorder them

3. **Save Your Form**:
   - Click "Save Form" to store the form structure to the API
   - Form is persisted and can be loaded in the Dynamic Form viewer

### Dynamic Form Viewer (Form Filling)

1. **View Form Pages**:
   - The form displays one page at a time
   - Page counter shows "Page X of Y"
   - Red asterisk (*) indicates required fields

2. **Fill Out Fields**:
   - Required fields must be filled before moving forward
   - Error messages appear if you try to proceed without filling required fields

3. **Navigate Between Pages**:
   - Click "Next" to go to the next page (validates current page)
   - Click "Previous" to go back
   - "Previous" button is disabled on the first page

4. **Submit Form**:
   - Final page shows "Submit" button instead of "Next"
   - All required fields across all pages must be filled
   - Form data is submitted only when validation passes

---

## Technical Implementation

### Modified Files

1. **app/utils/form-utils.js**
   - Added `validateFieldValue()` function for field-level validation
   - Updated `validateFormShape()` to include 'page-break' type and 'required' property

2. **app/form-builder/page.jsx**
   - Added `updateRequired()` function to toggle required status
   - Updated `addField()` to include required property (default: false)

3. **app/form-builder/toolbar.jsx**
   - Added "Page Break" button (purple color)

4. **app/form-builder/sortable-item.jsx**
   - Shows required field checkbox for non-page-break fields
   - Special styling for page breaks (purple background)

5. **app/dynamic-form/page.jsx**
   - Page-based form structure with navigation
   - Client-side validation on "Next" button
   - Full validation on final "Submit"
   - Error display with red borders and messages
   - Form values persist as user navigates between pages

---

## Example Form Structure

```json
[
  {
    "id": "field1",
    "type": "text",
    "label": "Full Name",
    "required": true,
    "options": []
  },
  {
    "id": "pagebreak1",
    "type": "page-break",
    "label": "",
    "options": []
  },
  {
    "id": "field2",
    "type": "email",
    "label": "Email Address",
    "required": true,
    "options": []
  }
]
```

---

## Key Features

✅ **No Errors on Navigation**: Form data is preserved when navigating between pages
✅ **Smart Validation**: Only validates current page before "Next", validates all pages before "Submit"
✅ **Error Prevention**: Cannot submit form with missing required fields
✅ **User Feedback**: Clear error messages and visual indicators (red borders, asterisks)
✅ **Persistent Data**: Form values are kept as user navigates
✅ **Clean UI**: Intuitive page navigation with proper button states

---

## Testing

To test the multipage form:

1. Navigate to `/form-builder` - Create or edit forms
2. Navigate to `/dynamic-form` - Fill out and submit forms
3. Test cases:
   - Try clicking "Next" without filling required fields (should show errors)
   - Fill fields on page 1, go to page 2, go back (values should persist)
   - Try submitting without filling all required fields (should fail)
   - Fill all required fields and submit successfully

---

## Future Enhancements

- Field-level conditional logic
- Custom validation rules
- Multi-step form progress bar
- Form submission email notifications
- Form response analytics
