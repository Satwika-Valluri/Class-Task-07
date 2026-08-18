# Class Task 7 - Age Restricted Form

## 📋 Project Description
A comprehensive age verification form demonstrating **HTML form handling, CSS styling, and JavaScript validation** with **Internal, Inline & External** code implementation. This form ensures users are 18 years or older before granting access.

## 🎯 Features
- **Direct Age Input**: Users input their age directly (not date of birth)
- **Form Validation**: Real-time validation for all fields
- **Age Restriction**: Only allows users 18 years or older
- **Email Validation**: Ensures valid email format
- **Name Validation**: Validates name format and length
- **Terms & Conditions**: Requires user agreement
- **Error Messages**: Clear, helpful error messages for each field
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Accessibility**: Proper labels, semantic HTML, keyboard navigation

## 📁 File Structure
```
Class-Task-7-AgeForm/
├── index.html       (HTML with inline CSS and inline JavaScript)
├── style.css        (External CSS styling)
├── script.js        (External JavaScript validation logic)
└── README.md        (This file)
```

## 🎨 Technical Implementation

### HTML (index.html)
- Semantic form elements
- Inline CSS for quick styling
- Responsive viewport meta tag
- Inline JavaScript for real-time validation
- External script link

### Form Fields
1. **Full Name**
   - Text input with validation
   - Minimum 2 characters, maximum 50 characters
   - Only letters, spaces, hyphens, and apostrophes allowed

2. **Age (Direct Input)**
   - Number input (0-150)
   - Real-time age verification
   - Shows warning if under 18
   - Shows success message if 18+

3. **Email Address**
   - Email input with validation
   - Real-time email format checking
   - Must be valid email format

4. **Terms & Conditions**
   - Checkbox confirmation
   - Required to proceed
   - User must confirm they are 18+

### CSS (style.css)
- Modern gradient backgrounds
- Smooth transitions and animations
- Responsive grid layout
- Form focus states
- Success/Error/Warning styling
- Mobile-first design

### JavaScript (script.js)
- **validateName()**: Validates name format
- **validateAge()**: Validates age and checks if 18+
- **validateEmail()**: Validates email format
- **validateTerms()**: Checks terms acceptance
- **handleFormSubmit()**: Main form submission handler
- **showSuccessResult()**: Displays success message
- **showResultCard()**: Displays result cards
- **resetForm()**: Clears form and resets validation

### Inline JavaScript (in index.html)
- Real-time field validation as user types
- Live error message updates
- Email format checking
- Age requirement warnings
- Keyboard support

## 📊 Validation Flow
```
User Input
    ↓
Real-time Validation (Inline JS)
    ↓
Form Submit
    ↓
Comprehensive Validation (External JS)
    ↓
Age Check (Must be ≥ 18)
    ↓
Success or Error Display
```

## ✅ Form Rules
| Field | Requirement | Validation |
|-------|-------------|-----------|
| Name | 2-50 characters | Letters, spaces, hyphens, apostrophes |
| Age | 18-150 | Must be ≥ 18 years old |
| Email | Valid format | user@domain.com |
| Terms | Must accept | Checkbox required |

## 🚀 How to Use
1. Open `index.html` in a web browser
2. Fill in all form fields:
   - Enter your full name
   - Enter your age (direct input)
   - Enter your email address
3. Check the "I confirm..." checkbox
4. Click "Verify Age & Submit"
5. See verification result or error messages

## ⌨️ Keyboard Support
- **Tab**: Navigate between fields
- **Enter**: Submit form
- **Shift+Tab**: Navigate backwards

## 🎯 Error Handling
- **Name too short**: "Name must be at least 2 characters long"
- **Invalid name format**: "Name can only contain letters, spaces, hyphens, and apostrophes"
- **Age not provided**: "Age is required"
- **Age under 18**: "You must be 18 years or older to proceed"
- **Invalid email**: "Please enter a valid email address"
- **Terms not accepted**: "You must agree to the terms to proceed"

## 💡 Key Differences from Date of Birth
- **Direct Age Input**: Faster and simpler for users
- **No Date Calculation**: Server doesn't need to calculate age
- **Immediate Validation**: Age verification is instant
- **User Friendly**: Users can instantly see if they meet requirements

## 🔒 Security Notes
- This is client-side validation for UX purposes
- Server-side validation is required for production
- Age verification should be double-checked on the backend

## 👤 Author
- **Name**: Satwika-Valluri
- **Email**: meharsatwika985@gmail.com
- **Course**: Class Task 7

## 📝 License
Free to use for educational purposes.

---
**Created**: 2026-08-18 | **Version**: 1.0.0
