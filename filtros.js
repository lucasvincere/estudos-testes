const data = [
  { contato: "john@example.com", name: "John" },
  { contato: "jane@example.com", name: "Jane" },
  { contato: "john@example.com", name: "John Again" },
  { contato: "bob@example.com", name: "Bob" },
  { contato: "bob@example.com", name: "Bob" },
  { contato: "bob222@example.com", name: "Bob" },
  { contato: "bob@example.com", name: "Bob2" },
  { contato: "jane@example.com", name: "Jane 2" },
];

process.stdin.on('keypress', (ch, key) => {
  console.log('got "keypress"', ch, key);
  if (key && key.ctrl && key.name == 'c') {
    process.stdin.pause();
  }
});
