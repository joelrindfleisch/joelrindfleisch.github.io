const outputs = document.querySelectorAll('.output');
const commands = new Set(['e', 's', 'c', 'x']);

// 'x' matches no output section, so it clears the terminal.
function run(command) {
	for (const output of outputs) {
		output.hidden = output.dataset.command !== command;
	}
}

document.addEventListener('keydown', (event) => {
	// Leave browser shortcuts such as Ctrl+C and Cmd+S alone.
	if (event.ctrlKey || event.metaKey || event.altKey) return;
	const command = event.key.toLowerCase();
	if (commands.has(command)) run(command);
});

for (const key of document.querySelectorAll('.key')) {
	key.addEventListener('click', () => run(key.dataset.key));
}

document.getElementById('year').textContent = new Date().getFullYear();
