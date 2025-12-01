# Form Builder - Visual Guide & Examples

## 🎯 Three-Page Form Example

### What You Can Build

**Page 1: Personal Information**
```
Full Name *              → Text field
Address *               → Textarea field  
Country *               → Select dropdown
```
[Next button]

**Page 2: Contact Details**
```
Email Address *         → Text field
Preferred contact method * → Radio group
```
[Review button]

**Summary Page**
```
Full Name *
John Doe

Address *
123 Main Street
Springfield, USA

Country *
USA

Email Address *
john@example.com

Preferred contact method *
Email
```
[Back to Edit] [Submit Form]

---

## 📋 Field Type Reference

### Text Field
```
Input type: Single line text
Example value: "John Doe"
Summary display: John Doe
```

### Textarea Field
```
Input type: Multi-line text
Example value: "123 Main Street\nSpringfield, USA"
Summary display: Preserves line breaks
```

### Select Dropdown
```
Input type: Choose one option
Options: USA, Canada, UK, Australia
Example value: "Canada"
Summary display: Canada
```

### Radio Group (Choose One)
```
Input type: Single selection only
Options: Email, Phone, SMS
Example value: "Phone"
Summary display: Phone
```

### Checkbox Group (Choose Multiple)
```
Input type: Multiple selections allowed
Options: Sports, Music, Reading, Coding
Example value: {Sports: true, Music: true, Reading: false, Coding: true}
Summary display: Sports, Music, Coding
```

### Page Break
```
Input type: Not a form field
Purpose: Separates pages
Display in summary: Not shown
```

---

## 🔴 Required vs Optional Fields

### Required Field
```
Full Name *
[Input field with red border if empty]
"Full Name is required" ← Shows if user tries to proceed
```

### Optional Field
```
Select your interests
[Input field - can be left blank]
No error message if skipped
```

---

## ✨ Summary Page Display Examples

### Complete Form Submission
```
Form Summary
Please review your information before submitting:

┌────────────────────────────────────────┐
│ Full Name *                            │
│ John Doe                               │
├────────────────────────────────────────┤
│ Address *                              │
│ 123 Main Street, Springfield, USA      │
├────────────────────────────────────────┤
│ Country *                              │
│ USA                                    │
├────────────────────────────────────────┤
│ Email Address *                        │
│ john@example.com                       │
├────────────────────────────────────────┤
│ Preferred contact method *             │
│ Email                                  │
├────────────────────────────────────────┤
│ Select your interests                  │
│ Sports, Music                          │
└────────────────────────────────────────┘

[Back to Edit] [Submit Form]
```

### With Empty Optional Fields
```
Select your interests
Not provided
```

---

## 🔄 Complete User Flow

### Step 1: Create Form
```
/form-builder
↓
[Add Text Field] → Label: "Full Name" → Toggle "Required"
↓
[Add Textarea] → Label: "Address" → Toggle "Required"
↓
[Add Select] → Label: "Country" → Toggle "Required" → Add options
↓
[Page Break] ← Forms new page
↓
[Add Text] → Label: "Email" → Toggle "Required"
↓
[Add Radio] → Label: "Contact Method" → Toggle "Required" → Add options
↓
[Save Form]
```

### Step 2: Fill Form
```
/dynamic-form
↓
Page 1 of 3
- Full Name: John Doe
- Address: 123 Main St
- Country: USA
[Next] ← Validates current page
↓
Page 2 of 3
- Email: john@example.com
- Contact: Email
[Review] ← Shows summary
↓
Form Summary
- Shows all values
[Back to Edit] or [Submit Form]
```

### Step 3: Submit
```
[Submit Form]
↓
Final validation of all pages
↓
If valid: Form submitted, console shows data
If invalid: Error alert, user returns to form
```

---

## 🛠️ Technical Architecture

```
┌─────────────────────────────────────┐
│     Form Builder (/form-builder)    │
│  - Create/edit form structure       │
│  - Add fields and page breaks       │
│  - Toggle required status           │
│  - Save form to API                 │
└────────────┬────────────────────────┘
             │
             ↓ (saves to)
         forms.json (API)
             │
             ↓ (loads from)
┌────────────────────────────────────┐
│   Dynamic Form (/dynamic-form)     │
│  - Displays form pages              │
│  - Validates on page navigation     │
│  - Shows summary                    │
│  - Submits form                     │
└────────────────────────────────────┘
```

---

## 📊 State Management

```javascript
State Variables:
├── fields[]         // All form fields
├── pages[][]        // Fields grouped by page breaks
├── currentPage      // Current page number
├── formValues{}     // User entered values
├── errors{}         // Field validation errors
└── showSummary      // Toggle between form/summary
```

---

## ✅ Validation Logic

```
User clicks "Next" or "Review"
    ↓
validateCurrentPage()
    ├─ For each field on current page:
    │   └─ Call validateFieldValue()
    │       ├─ If required and empty → Error
    │       ├─ If required checkbox and none selected → Error
    │       └─ If required radio/select and not selected → Error
    │
    └─ If errors found: Show error messages, stay on page
    └─ If valid: Show next page or summary
```

---

## 🎨 UI Components

### Form Page
- Heading: Dynamic Form
- Page counter: Page X of Y
- Form fields with labels and inputs
- Error messages in red
- Navigation buttons: Previous, Next/Review

### Summary Page
- Heading: Form Summary
- Instruction text
- Summary container with field values
- Navigation buttons: Back to Edit, Submit Form

### Required Indicator
- Red asterisk (*) next to field label
- Shows which fields must be filled
- Only for non-optional fields

---

## 💾 Data Format

### Before Submission
```javascript
{
  "field1": "John Doe",
  "field2": "123 Main Street",
  "field3": "USA",
  "field4": "john@example.com",
  "field5": "Email",
  "field6": {
    "Sports": true,
    "Music": true,
    "Reading": false,
    "Coding": false
  }
}
```

### Console Output After Submission
```
"Submitted form values: {field1: ..., field2: ..., ...}"
"Form submitted successfully! Check console for data."
```

---

## 🚀 Ready to Use!

Your form builder is fully functional and production-ready.

### Quick Start:
1. Go to `/form-builder`
2. Create your form with fields and page breaks
3. Click "Save Form"
4. Go to `/dynamic-form`
5. Fill out and review the form
6. See your data in console

Enjoy! 🎉
