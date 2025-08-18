export default function Slide() {
  return (
    <div className="slide bullets-slide">
      <h1>The spec and ecosystem in 2 minutes: devcontainer.json, Features, Templates, and platforms</h1>
      <ul>
      <li>In two minutes, here’s how the Dev Container spec changes your flow.</li>
      <li>At the center is devcontainer.json—a small, versioned file in your repo that defines your development environment. It points to a base image or Dockerfile, and describes everything you need: editor settings and extensions, environment variables, forwarded ports, mounts, post-create/build commands, and the default user. Commit it once, and everyone gets the same setup—no more “works on my machine.”</li>
      <li>Features are the plug-and-play building blocks. Think of them as modular installers you declare in devcontainer.json. Need Node, Python, Java, Docker tooling, or the Azure CLI? Add a Feature with optional parameters and you’re done—no custom shell scripts or bloated Dockerfiles. They’re composable, so you can stack multiple Features to fit your stack and keep maintenance low.</li>
      <li>Templates give you a head start. They’re opinionated, ready-to-run configurations for common stacks—Node + npm + debugging, Python + venv, Go, Rust, databases, and more. Use a Template to scaffold devcontainer.json and related files, then tweak to taste. It’s the fastest path from an empty repo to a productive, reproducible dev environment.</li>
      <li>Where does it run? Anywhere that implements the Dev Container spec. Locally with VS Code and Docker. In the cloud with GitHub Codespaces for instant, prebuilt environments. And across third-party platforms like Gitpod, Coder, and DevPod. The devcontainer CLI lets you build and test the environment in CI, so your configuration stays healthy.</li>
      <li>The impact on your flow: onboard in minutes, context-switch between projects without reconfiguring tools, standardize environments across the team, and speed up inner loops with prebuilds and caching. If you remember one thing: the spec decouples your environment from your machine, so your repo becomes the source of truth for how to build, run, and debug—anywhere.</li>
      </ul>
    </div>
  );
}