# Skill Creator

A skill that helps you create new Claude Code skills through an interactive workflow.

## Triggers

Use this skill when the user wants to:
- Create a new skill
- Add a skill to the project
- "Make a skill for..."
- "I need a skill that..."
- `/skill-creator`
- `/create-skill`
- `/new-skill`

## Workflow

### Step 1: Gather Skill Purpose

Ask the user:

```
What should this skill do?

Please describe:
1. **Purpose**: What task or workflow does this skill handle?
2. **Context**: When should Claude use this skill?
3. **Output**: What should the skill produce or accomplish?
```

Wait for the user's response before proceeding.

### Step 2: Gather Trigger Phrases

Ask the user:

```
What phrases should trigger this skill?

Examples:
- Slash commands: `/deploy`, `/review-pr`, `/generate-tests`
- Natural phrases: "deploy to production", "review this PR", "write tests for..."
- Keywords: When user mentions "deployment", "testing", etc.

List 3-5 trigger phrases:
```

Wait for the user's response before proceeding.

### Step 3: Gather Additional Details (Optional)

Ask the user:

```
Any additional details? (optional, press Enter to skip)

- **Tools needed**: Does it need specific tools? (Bash, file operations, web fetch, etc.)
- **Inputs required**: What information does it need from the user?
- **Examples**: Any specific examples of how it should work?
- **Constraints**: Any rules or limitations?
```

Wait for the user's response before proceeding.

### Step 4: Generate the Skill

Based on the gathered information, generate the complete SKILL.md file.

#### Skill Directory Structure
```
.claude/skills/<skill-name>/
└── SKILL.md
```

#### SKILL.md Template

```markdown
# [Skill Name]

[One-line description of what the skill does]

## Triggers

Use this skill when the user:
- [Trigger phrase 1]
- [Trigger phrase 2]
- [Trigger phrase 3]
- `/[slash-command]`

## Description

[Detailed description of the skill's purpose and when to use it]

## Workflow

### Step 1: [First Action]
[What Claude should do first]

### Step 2: [Second Action]
[What Claude should do next]

### Step 3: [Final Action]
[How to complete the task]

## Inputs

| Input | Required | Description |
|-------|----------|-------------|
| [input1] | Yes/No | [What this input is for] |

## Outputs

- [What the skill produces]
- [Any files created or modified]

## Examples

### Example 1: [Scenario]
**User**: [Example user request]
**Claude**: [How Claude should respond]

## Constraints

- [Any rules or limitations]
- [Things the skill should NOT do]

## Related Skills

- [Other skills that work well with this one]
```

### Step 5: Confirm and Create

Show the user a preview of the generated SKILL.md and ask:

```
Here's your skill preview:

[Show generated SKILL.md content]

Ready to create this skill?
- Skill location: .claude/skills/[skill-name]/SKILL.md

Type 'yes' to create, or let me know what to change.
```

If confirmed, create the skill directory and SKILL.md file.

## Output

After creation, provide:

```
Skill created successfully!

Location: .claude/skills/[skill-name]/SKILL.md

To use this skill:
- Say: "[trigger phrase]"
- Or use: /[slash-command]

To modify: Edit .claude/skills/[skill-name]/SKILL.md
```

## Best Practices for Generated Skills

When generating skills, follow these guidelines:

1. **Clear Triggers**: Make trigger phrases specific and unambiguous
2. **Structured Workflow**: Break complex tasks into numbered steps
3. **User Confirmation**: Always confirm before destructive actions
4. **Examples**: Include at least one concrete example
5. **Constraints**: Define what the skill should NOT do
6. **Single Responsibility**: Each skill should do one thing well

## Constraints

- Do NOT create skills that could be harmful or bypass security
- Do NOT create skills without user confirmation
- Keep skill names lowercase with hyphens (e.g., `code-review`, `deploy-app`)
- Always validate the skill name doesn't conflict with existing skills
