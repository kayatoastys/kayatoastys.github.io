(function () {
  const body = document.getElementById('termBody');
  const form = document.getElementById('termForm');
  const input = document.getElementById('termInput');
  if (!body || !form || !input) return;

  // Edit these to make the terminal talk about you.
  const commands = {
    help: () =>
      'try: hi, whoami, skills, contact, sudo hire-me, clear',
    hi: () => "hi! thanks for saying hello — scroll down to see what I've been working on.",
    hello: () => commands.hi(),
    whoami: () =>
      'Your Name — Cybersecurity & Digital Forensics student. See #about for the full story.',
    skills: () =>
      'programming, networking, digital security, and system administration — see #skills',
    contact: () =>
      'kaylachuaky@gmail.com · github.com/kayatoastys · see #contact for more',
    'sudo hire-me': () =>
      "happy to talk — scroll to #contact and let's chat.",
    clear: () => { body.innerHTML = ''; return null; },
  };

  function printLine(text, cls) {
    const p = document.createElement('p');
    p.className = 'term-line' + (cls ? ' ' + cls : '');
    p.textContent = text;
    body.appendChild(p);
    body.scrollTop = body.scrollHeight;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const raw = input.value.trim();
    if (!raw) return;
    printLine(raw, 'echo');

    const key = raw.toLowerCase();
    const handler = commands[key];
    if (handler) {
      const out = handler();
      if (out) printLine(out);
    } else {
      printLine(`command not found: "${raw}" — type "help"`, 'err');
    }
    input.value = '';
  });
})();
