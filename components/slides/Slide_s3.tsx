export default function Slide() {
  return (
    <div className="slide bullets-slide">
      <h1>Fast, secure inner loop: best practices that actually move the needle</h1>
      <ul>
      <li>Title: Fast, secure inner loop: best practices that actually move the needle</li>
      <li>If you have ever thought, "it works on my machine," devcontainers are the lever that turns that from a hope into a guarantee. A devcontainer defines your development environment as code: base image, tools, extensions, tasks, and settings. Spin it up anywhere, and you get the same result—no drift, no tribal setup knowledge.</li>
      <li>Here are best practices that actually move the needle on speed and security.</li>
      <li>1) Optimize for fast inner loops</li>
      <li>- Prebuild your image. Bake toolchains, language servers, and OS packages into the image so post-create work is minimal. Use your CI to build and push the dev image on every main branch change.</li>
      <li>- Cache smartly. Use multi-stage Dockerfiles and layer ordering so expensive steps rarely rebuild. For package managers, combine install steps in a single RUN, clean caches, and prefer build cache or mount caches where supported.</li>
      <li>- Separate code from dependencies. Bind-mount your repo, but keep heavy dependency folders (node_modules, virtualenvs, cargo/target, Maven/Gradle caches) on named volumes to avoid reinstalling on every container recreate.</li>
      <li>- Right-size onCreate/postCreate. Heavy installs go into the image. onCreateCommand runs once per container; postStartCommand should be light and repeatable. Make scripts idempotent.</li>
      <li>- Pin versions for determinism. Lock compiler, SDK, and tool versions so everyone’s editor and build behavior matches.</li>
      <li>2) Build security into the dev environment</li>
      <li>- Start from a minimal, vetted base and pin by digest (not latest). Smaller images mean fewer CVEs and faster pulls.</li>
      <li>- Run as a non-root user. Drop unnecessary Linux capabilities; avoid privileged containers and Docker-in-Docker unless you truly need them.</li>
      <li>- Keep prod runtime deps out of the dev image. Use separate images for dev and CI/runtime to reduce attack surface and avoid accidental drift.</li>
      <li>- Manage secrets properly. Do not bake secrets into devcontainer.json or Dockerfiles. Use your platform’s secret store and environment injection; never commit secrets.</li>
      <li>- Scan regularly. Include image scanning in CI and schedule rebuilds to pull patched base layers.</li>
      <li>3) Eliminate drift and improve collaboration</li>
      <li>- Commit the .devcontainer folder with devcontainer.json, Dockerfile, and setup scripts. Include recommended editor extensions and settings.</li>
      <li>- Align with CI. Build and test in the same dev image locally and in CI to ensure parity. If CI passes, your local should match.</li>
      <li>- Make it ephemeral by design. Developers should be able to blow away and recreate a container in minutes without losing state. Persist only what matters (source and caches).</li>
      <li>- Document outcomes, not steps. The devcontainer becomes the documentation: opening the repo should be the entire setup guide.</li>
      <li>What you should see after adopting these practices:</li>
      <li>- Onboarding drops from hours to minutes because the environment is prebuilt and reproducible.</li>
      <li>- Cold starts shrink because tools and language servers are baked in and caches are reused.</li>
      <li>- Fewer environment-related bugs because everyone runs the same stack.</li>
      <li>- Lower exposure to vulnerabilities thanks to minimal, pinned images and routine scans.</li>
      <li>Action plan for this week:</li>
      <li>- Add a .devcontainer with a minimal, pinned base image and a non-root user.</li>
      <li>- Move installs into the image, keep postCreate light, and add volumes for heavy caches.</li>
      <li>- Wire a CI job to prebuild and scan the dev image.</li>
      <li>- Pin versions and commit it all so your team starts fast and stays secure.</li>
      </ul>
    </div>
  );
}