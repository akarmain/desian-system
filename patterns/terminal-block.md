# Terminal Block Pattern

Display code, commands, or terminal output for documentation, tutorials, or technical showcases.

## Purpose

- Showcase CLI commands or API usage
- Display code snippets with execution output
- Technical documentation (setup, deployment)
- Terminal UI aesthetic for brand alignment

## Components

- **Card:** `variant="terminal"` (dark background, CRT effect)
- **CommandPanel:** Reusable terminal widget with prompt lines
- **Badge:** Status indicators (✓ ok, ⚠ warning, ✗ error)

## Code Example

```tsx
<Card variant="terminal">
  <CardHeader>
    <CardTitle>Deploy Command</CardTitle>
  </CardHeader>
  <CardContent className="font-mono text-sm space-y-1">
    <div>$ <span className="text-cyan">npm run build</span></div>
    <div className="text-green">✓ Build completed (2.3s)</div>
    <div>$ <span className="text-cyan">npm run deploy</span></div>
    <div className="text-green">✓ Deployed to production</div>
  </CardContent>
</Card>
```

## Best Practices

- **Monospace font:** JetBrains Mono or similar
- **Contrast:** Ensure text readable against background
- **Mobile:** Don't use tiny fonts, scale appropriately
- **Syntax highlighting:** Use semantic colors for commands/output
- **Line breaks:** Proper spacing between commands and output
- **Copyable:** Consider adding "Copy" button for code blocks

## Status Colors

```
Success (✓): Green     #00ff88
Warning (⚠): Amber     #ffb800
Error (✗):   Red       #ff3b5c
Prompt ($):  Cyan      #00e5ff
Text:        Default   #eeeaff (dark)
```

## Examples

### Command Output

```
$ npm install @akarmain/design-system
added 245 packages
✓ Ready to use
```

### API Call

```
$ curl https://api.example.com/users
{
  "users": [
    { "id": 1, "name": "Alice" },
    { "id": 2, "name": "Bob" }
  ]
}
```

