# Forge Skills

This directory contains reusable skill documents that provide instructions for common development tasks in this project.

## Available Skills

### pet-form-generation

**Purpose**: Add conditional form fields based on pet attendance options

**Use when**: You need to collect pet-related information (name, type, size, special needs) only when guests indicate they're bringing a pet.

**Key features**:
- Show/hide conditional fields based on yes/no selection
- Support for single or multiple pets
- Validation rules for required/optional fields
- Styling that matches existing form aesthetic
- Google Sheets integration guidance

**Load with**: `load_skill("pet-form-generation")`

## How to Use Skills

1. **Identify the task**: Determine which skill applies to your current development task
2. **Load the skill**: Use `load_skill("<skill-name>")` to load the full instructions
3. **Follow the instructions**: Implement according to the patterns and examples in the skill document
4. **Test thoroughly**: Use the testing checklist provided in each skill

## Creating New Skills

When creating a new skill document:

1. Create a new directory: `.forge/skills/<skill-name>/`
2. Add a `SKILL.md` file with:
   - Clear overview and purpose
   - When to use the skill
   - Step-by-step instructions
   - Code examples
   - Testing checklist
   - Common variations
3. Update this README with the new skill

## Skill Document Structure

Each skill should include:

- **Overview**: Brief description of what the skill does
- **When to Use**: Specific scenarios where the skill applies
- **Instructions**: Step-by-step implementation guide
- **Code Examples**: Complete, working code snippets
- **Variations**: Common alternative implementations
- **Testing**: Checklist for verification
- **Notes**: Additional context, gotchas, or best practices
