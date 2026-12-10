# Pet Form Generation

This skill provides instructions for adding conditional form fields based on pet options to the wedding invitation RSVP form.

## Overview

The pet form generation skill enables dynamic form fields that appear when a guest indicates they will bring a pet. This is useful for collecting additional information (pet name, type, size, special needs) only when relevant.

## When to Use This Skill

Use this skill when:
- Adding a "Bringing a pet?" yes/no field to the RSVP form
- Creating conditional fields that show/hide based on pet attendance
- Collecting pet-specific information (name, type, breed, size, dietary restrictions, etc.)
- Implementing form validation for pet-related fields

## Form Structure Pattern

### 1. Base Pet Question Field

Add a yes/no field to determine if the guest is bringing a pet:

```html
<div class="element">
    <label for="bringingPet">Bringing a pet?</label>
    <select id="bringingPet" name="BringingPet" required="required">
        <option value="">Please select...</option>
        <option value="No">No</option>
        <option value="Yes">Yes</option>
    </select>
</div>
```

### 2. Conditional Pet Details Section

Add a hidden section that appears when "Yes" is selected:

```html
<div id="petDetails" class="pet-details" style="display: none;">
    <div class="element">
        <label for="petName">Pet's Name</label>
        <input type="text" id="petName" name="PetName">
    </div>
    <div class="element">
        <label for="petType">Type of Pet</label>
        <select id="petType" name="PetType">
            <option value="">Please select...</option>
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
            <option value="Other">Other</option>
        </select>
    </div>
    <div class="element">
        <label for="petSize">Pet Size</label>
        <select id="petSize" name="PetSize">
            <option value="">Please select...</option>
            <option value="Small">Small (under 20 lbs)</option>
            <option value="Medium">Medium (20-50 lbs)</option>
            <option value="Large">Large (over 50 lbs)</option>
        </select>
    </div>
    <div class="element">
        <label for="petNotes">Special needs or notes</label>
        <input type="text" id="petNotes" name="PetNotes" placeholder="Allergies, behavioral notes, etc.">
    </div>
</div>
```

## JavaScript Logic

### Show/Hide Conditional Fields

Add this JavaScript to toggle the pet details section:

```javascript
// Add inside the window.addEventListener("load", function() { ... }) block
const bringingPetSelect = document.getElementById('bringingPet');
const petDetailsSection = document.getElementById('petDetails');
const petFields = petDetailsSection.querySelectorAll('input, select');

bringingPetSelect.addEventListener('change', function() {
    if (this.value === 'Yes') {
        petDetailsSection.style.display = 'block';
        // Make pet fields required when visible
        petFields.forEach(field => {
            if (field.id !== 'petNotes') { // Notes are optional
                field.setAttribute('required', 'required');
            }
        });
    } else {
        petDetailsSection.style.display = 'none';
        // Remove required attribute when hidden
        petFields.forEach(field => {
            field.removeAttribute('required');
            field.value = ''; // Clear values
        });
    }
});
```

### Form Submission Handling

The existing form submission handler will automatically include pet fields in the FormData when they are filled out. No changes needed to the fetch logic.

## CSS Styling

### Pet Details Section Styling

Add these styles to match the existing form aesthetic:

```css
.pet-details {
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px dashed #d9d9d9;
}

.pet-details legend {
    font-size: 0.9rem;
    color: #64766A;
    font-weight: 600;
    margin: -2.5rem auto 1.5rem;
    padding: 0.5rem 1rem;
}

/* Smooth transition for showing/hiding */
.pet-details {
    transition: opacity 300ms ease, max-height 300ms ease;
}

.pet-details[style*="display: none"] {
    opacity: 0;
    max-height: 0;
    overflow: hidden;
}

.pet-details[style*="display: block"] {
    opacity: 1;
    max-height: 1000px;
}
```

## Common Variations

### Multiple Pets

To support multiple pets, use a number input and dynamically generate pet detail sections:

```html
<div class="element">
    <label for="numberOfPets">How many pets?</label>
    <select id="numberOfPets" name="NumberOfPets">
        <option value="0">0</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
    </select>
</div>
<div id="petsContainer"></div>
```

```javascript
const numberOfPetsSelect = document.getElementById('numberOfPets');
const petsContainer = document.getElementById('petsContainer');

numberOfPetsSelect.addEventListener('change', function() {
    const count = parseInt(this.value);
    petsContainer.innerHTML = '';
    
    for (let i = 1; i <= count; i++) {
        const petSection = document.createElement('div');
        petSection.className = 'pet-details';
        petSection.innerHTML = `
            <legend>Pet ${i}</legend>
            <div class="element">
                <label for="petName${i}">Pet's Name</label>
                <input type="text" id="petName${i}" name="PetName${i}" required>
            </div>
            <div class="element">
                <label for="petType${i}">Type</label>
                <select id="petType${i}" name="PetType${i}" required>
                    <option value="">Please select...</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Other">Other</option>
                </select>
            </div>
        `;
        petsContainer.appendChild(petSection);
    }
});
```

### Pet Type with "Other" Text Input

Show a text input when "Other" is selected:

```html
<div class="element">
    <label for="petType">Type of Pet</label>
    <select id="petType" name="PetType">
        <option value="">Please select...</option>
        <option value="Dog">Dog</option>
        <option value="Cat">Cat</option>
        <option value="Bird">Bird</option>
        <option value="Other">Other</option>
    </select>
</div>
<div class="element" id="otherPetTypeContainer" style="display: none;">
    <label for="otherPetType">Please specify</label>
    <input type="text" id="otherPetType" name="OtherPetType">
</div>
```

```javascript
const petTypeSelect = document.getElementById('petType');
const otherPetTypeContainer = document.getElementById('otherPetTypeContainer');
const otherPetTypeInput = document.getElementById('otherPetType');

petTypeSelect.addEventListener('change', function() {
    if (this.value === 'Other') {
        otherPetTypeContainer.style.display = 'block';
        otherPetTypeInput.setAttribute('required', 'required');
    } else {
        otherPetTypeContainer.style.display = 'none';
        otherPetTypeInput.removeAttribute('required');
        otherPetTypeInput.value = '';
    }
});
```

## Validation Rules

1. **Required fields**: When pet details are visible, make key fields (name, type, size) required
2. **Optional fields**: Notes/special needs should remain optional
3. **Clear on hide**: When pet details are hidden, clear all values and remove required attributes
4. **Prevent submission**: Ensure hidden fields don't block form submission

## Google Sheets Integration

The existing Google Apps Script endpoint will automatically receive pet-related fields. Ensure your Google Sheet has columns for:
- `BringingPet` (Yes/No)
- `PetName`
- `PetType`
- `PetSize`
- `PetNotes`

Or for multiple pets:
- `NumberOfPets`
- `PetName1`, `PetName2`, etc.
- `PetType1`, `PetType2`, etc.

## Accessibility Considerations

1. Use proper `<label for="...">` associations
2. Include `aria-describedby` for help text
3. Announce dynamic content changes with `aria-live` regions
4. Ensure keyboard navigation works for all conditional fields
5. Use semantic HTML (`<fieldset>` and `<legend>` for grouped fields)

## Testing Checklist

- [ ] Pet question field appears in form
- [ ] Selecting "Yes" shows pet details section
- [ ] Selecting "No" hides pet details section
- [ ] Required validation works when pet details are visible
- [ ] Hidden fields don't block form submission
- [ ] Form data includes pet information when submitted
- [ ] Styling matches existing form aesthetic
- [ ] Mobile responsive design works
- [ ] Keyboard navigation functions properly
- [ ] Screen reader announces changes appropriately

## Example: Complete Implementation

Here's a complete example integrating pet fields into the existing form:

```html
<!-- Add after the "Total Guests" field -->
<div class="element">
    <label for="bringingPet">Bringing a pet?</label>
    <select id="bringingPet" name="BringingPet" required="required">
        <option value="">Please select...</option>
        <option value="No">No</option>
        <option value="Yes">Yes</option>
    </select>
</div>

<div id="petDetails" class="pet-details" style="display: none;">
    <div class="element">
        <label for="petName">Pet's Name</label>
        <input type="text" id="petName" name="PetName">
    </div>
    <div class="element">
        <label for="petType">Type of Pet</label>
        <select id="petType" name="PetType">
            <option value="">Please select...</option>
            <option value="Dog">Dog</option>
            <option value="Cat">Cat</option>
            <option value="Other">Other</option>
        </select>
    </div>
</div>
```

```javascript
// Add to existing window.addEventListener("load", ...) block
const bringingPetSelect = document.getElementById('bringingPet');
const petDetailsSection = document.getElementById('petDetails');

if (bringingPetSelect && petDetailsSection) {
    const petFields = petDetailsSection.querySelectorAll('input, select');
    
    bringingPetSelect.addEventListener('change', function() {
        if (this.value === 'Yes') {
            petDetailsSection.style.display = 'block';
            petFields.forEach(field => {
                field.setAttribute('required', 'required');
            });
        } else {
            petDetailsSection.style.display = 'none';
            petFields.forEach(field => {
                field.removeAttribute('required');
                field.value = '';
            });
        }
    });
}
```

```css
/* Add to existing styles */
.pet-details {
    margin-top: 1.5rem;
    padding-top: 1.5rem;
    border-top: 1px dashed #d9d9d9;
}
```

## Notes

- Keep the existing form structure and styling conventions
- Maintain the Montserrat font family for consistency
- Use the same border and spacing patterns as existing fields
- Ensure the gradient button animation still works
- Test with the existing Google Apps Script endpoint
- Consider venue pet policies when implementing
