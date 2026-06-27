# PowerShell Rules

---

## Developer Environment

| Item | Value |
|---|---|
| OS | Windows 11 |
| Shell | PowerShell (not CMD, not Bash) |
| Editor | VS Code |
| Node | 18+ (verify with `node -v`) |
| Package Manager | npm |

---

## Command Rules

1. Always provide PowerShell syntax. Never provide Bash or CMD syntax.
2. Never use `&&` to chain commands — use `;` or separate lines in PowerShell.
3. Never assume Linux path separators. Use `\` or PowerShell-safe paths.
4. When creating folders, use `New-Item -ItemType Directory -Force -Path`.
5. When creating files, provide full file content — never just the path.
6. When a package must be installed, provide the exact `npm install` command.
7. Prefix all PowerShell-specific commands with `# PowerShell` comments where helpful.

---

## Project Path Convention

Assume the developer runs all commands from inside the project root:

```powershell
cd C:\Users\<YourName>\Projects\proposalflow
```

All relative paths in commands assume you are inside this folder.

---

## After Every Task

Provide verification steps in this format:

```
✅ Verification Steps

1. Run: npm run dev
2. Open: http://localhost:3000
3. Expected result: [describe what should appear]
4. If error: [common fix]
```

---

## File Creation Format

When providing a file to create, always show:

```
📄 File: app/layout.tsx
```

Followed by the complete file contents inside a code block.

Never say "create this file" without showing the full contents.

---

## Environment Variable Rules

1. Never commit `.env.local` to git.
2. Always maintain `.env.example` with variable names but no values.
3. When adding a new env variable, update `.env.example` first.

---

## Folder Creation Commands

```powershell
# Create a single folder
New-Item -ItemType Directory -Force -Path "app\(auth)\login"

# Create multiple folders at once (run separately)
New-Item -ItemType Directory -Force -Path "app\(auth)\login"
New-Item -ItemType Directory -Force -Path "app\(auth)\signup"
New-Item -ItemType Directory -Force -Path "components\auth"
```

---

## Safety Rules

1. Never make multiple major architectural changes in a single task.
2. The project must be runnable after every task.
3. Never delete files without explicit instruction.
4. Always suggest the next task — never implement it unasked.
