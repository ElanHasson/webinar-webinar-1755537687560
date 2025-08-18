export default function Slide() {
  return (
    <div className="slide bullets-slide">
      <h1>Dev–CI parity and the adoption checklist: what to do next</h1>
      <ul>
      <li>To wrap up: devcontainers change your flow by making Dev–CI parity the default. The container you code in is the one your pipeline builds and tests in—so “works on my machine” becomes “works in our container.”</li>
      <li>Make parity real:</li>
      <li>- Use one Dockerfile (multi-stage if needed). Point devcontainer.json to the same build target CI uses.</li>
      <li>- Pin OS/toolchain versions and use lockfiles; publish multi-arch images if you have mixed ARM/AMD64 teams.</li>
      <li>- Share the same compose services and data seeds; prefer ephemeral volumes for repeatability.</li>
      <li>- Run identical commands locally and in CI (make ci, npm test, etc.).</li>
      <li>- Prebuild images to cut startup time.</li>
      <li>Adoption checklist—what to do next:</li>
      <li>- Pick a pilot repo. Add .devcontainer/devcontainer.json and reuse the CI Dockerfile.</li>
      <li>- Define tasks for build/test/lint that mirror CI.</li>
      <li>- Enable prebuilds/caching; push a base image to your registry.</li>
      <li>- Security pass: non-root user, no baked secrets, image scanning.</li>
      <li>- Template it for new repos; document onboarding; track metrics (time-to-first-green, cold-start time, env-related failures).</li>
      <li>Call to action: open a PR today. If you can go from clone → devcontainer up → run CI tests locally in minutes, you’ve got parity in practice.</li>
      </ul>
    </div>
  );
}