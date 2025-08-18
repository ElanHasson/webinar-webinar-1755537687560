export default function Slide() {
  return (
    <div className="slide bullets-slide">
      <h1>Live mini‑demo: open repo → prebuilt devcontainer → run and debug</h1>
      <ul>
      <li>0:00 — Title card on screen: “Live mini‑demo: open repo → prebuilt devcontainer → run and debug”.</li>
      <li>Narration: In the next two and a half minutes, I’ll go from zero to running and debugging without installing anything locally.</li>
      <li>0:05 — Show a GitHub repo in the browser (repo contains .devcontainer folder). Point at the Prebuilds badge or note in README.</li>
      <li>Narration: This repo has a devcontainer checked in, and a prebuild configured. That means the environment is prebuilt and cached.</li>
      <li>0:12 — Click Code → Create codespace on main. Confirm the prebuild status says Ready. Click Create.</li>
      <li>Narration: I’m opening it in a prebuilt devcontainer. No SDKs or tools on my machine—everything’s in the container.</li>
      <li>0:22 — VS Code web/editor opens. Briefly show .devcontainer/devcontainer.json and .vscode/launch.json.</li>
      <li>Narration: The devcontainer defines the OS image, features, and post-setup steps; the debug configuration is checked in. Everyone gets the same setup.</li>
      <li>0:32 — Open Terminal; run a quick check like `node -v` (already available).</li>
      <li>Narration: Toolchains are ready because the prebuild baked them in.</li>
      <li>0:38 — Start the app with the debug configuration. Click Run and Debug panel → select “Launch API” (or press F5).</li>
      <li>Narration: I’ll launch directly under the debugger using the repo’s launch config—no manual attach.</li>
      <li>0:48 — Watch the integrated terminal output. VS Code shows a forwarded port (e.g., 3000). Click the forwarded port to open in the browser.</li>
      <li>Narration: Ports are forwarded automatically from the container.</li>
      <li>0:58 — In editor, open a route or handler file (e.g., src/routes/todos.ts). Set a breakpoint in the request handler.</li>
      <li>Narration: I’ll set a breakpoint to prove we’re debugging inside the container.</li>
      <li>1:05 — In the browser, refresh or trigger the endpoint. Switch back to editor where execution hits the breakpoint.</li>
      <li>Narration: Breakpoint hit. I can inspect variables, step through, and evaluate expressions—all inside the devcontainer.</li>
      <li>1:20 — Step over a line; show Variables and Call Stack briefly. Continue execution.</li>
      <li>Narration: This works the same for every teammate because the environment is defined in code.</li>
      <li>1:30 — Show devcontainer.json briefly: highlight features (e.g., Node), forwardPorts, and postCreateCommand.</li>
      <li>Narration: Prebuilds ran the install and setup ahead of time, so first open is fast.</li>
      <li>1:40 — Optional: show Command Palette → Dev Containers: Rebuild Container or Codespaces: Stop Current Codespace.</li>
      <li>Narration: If I rebuild or a new teammate joins, they get the same, reproducible workspace—no “works on my machine.”</li>
      <li>1:55 — Close with the app still running.</li>
      <li>Narration: That’s open repo, prebuilt devcontainer, run and debug—in under two minutes.</li>
      <li>2:05 — Quick recap on screen: Reproducible setup, Zero local installs, Debug configs as code.</li>
      <li>Narration: Devcontainers turn setup into source, speed onboarding, and make debugging consistent.</li>
      <li>2:20 — Transition slide: Next: how to add a devcontainer to your repo.</li>
      </ul>
    </div>
  );
}