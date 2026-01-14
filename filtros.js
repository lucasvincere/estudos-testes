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


const uniqueContatos = Array.from(
  new Map(data.map(item => [item.contato, item])).values()
)

console.log(uniqueContatos)
