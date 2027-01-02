"use strict";
const status = document.querySelector("#copy-status");
for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copy);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent);
      button.textContent = "Copied";
      status.textContent = "Copied to clipboard.";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Selected";
      status.textContent = "Text selected. Copy it with your keyboard.";
    }
    window.setTimeout(() => { button.textContent = "Copy"; }, 2200);
  });
}

// Static links are authoritative when the public API is unavailable or the latest
// release is incomplete. A transition happens only after validating every value.
const releaseEndpoint = "https://api.github.com/repos/dev-shubhamyadav/DiskLift/releases/latest";
const releaseBase = "https://github.com/dev-shubhamyadav/DiskLift/releases/";
const fallbackVersion = "v1.1.0";
const fallbackDigest = "84d172fb2b767248c20ff67241ced8bcd6c9b1de05b53c8ce8a117b7156142c1";
function stableVersion(tag) {
  if (typeof tag !== "string") return null;
  const match = /^v(0|[1-9][0-9]{0,8})\.(0|[1-9][0-9]{0,8})\.(0|[1-9][0-9]{0,8})$/.exec(tag);
  return match ? match.slice(1).map(Number) : null;
}
function newerVersion(version, baseline) {
  for (let i = 0; i < 3; i += 1) {
    if (version[i] !== baseline[i]) return version[i] > baseline[i];
  }
  return false;
}
function readReleaseRecord(data) {
  if (!data || data.draft !== false || data.prerelease !== false) return null;
  const version = stableVersion(data.tag_name);
  if (!version) return null;
  const tag = "v" + version.join(".");
  if (data.tag_name !== tag) return null;
  const filename = "DiskLift-" + version.join(".") + "-arm64.dmg";
  const base = releaseBase + "download/" + tag + "/";
  if (data.html_url !== releaseBase + "tag/" + tag || !Array.isArray(data.assets)) return null;
  function exactAsset(name) {
    const candidates = data.assets.filter(asset => asset && asset.name === name);
    if (candidates.length !== 1) return null;
    const asset = candidates[0];
    return asset.state === "uploaded" && Number.isSafeInteger(asset.size) && asset.size > 0 &&
      asset.browser_download_url === base + name ? asset : null;
  }
  const dmg = exactAsset(filename);
  const checksum = exactAsset(filename + ".sha256");
  const signature = exactAsset(filename + ".sig");
  if (!dmg || !checksum || !signature || checksum.size > 4096 || signature.size > 4096 ||
      typeof dmg.digest !== "string" || dmg.digest.length !== 71 || !/^sha256:[a-f0-9]{64}$/i.test(dmg.digest)) return null;
  return {
    tag, filename, digest: dmg.digest.slice(7).toLowerCase(),
    size: dmg.size, dmgURL: base + filename,
    checksumURL: base + filename + ".sha256",
    signatureURL: base + filename + ".sig"
  };
}
function releaseMetadata(data) {
  const record = readReleaseRecord(data);
  return record && newerVersion(stableVersion(record.tag), stableVersion(fallbackVersion)) ? record : null;
}
function applyRelease(release) {
  const links = [...document.querySelectorAll("[data-dmg-link]")];
  const fields = {};
  for (const id of ["release-version", "release-build", "release-platform", "release-size", "digest", "verify-command", "digest-link", "signature-link", "release-status"]) {
    fields[id] = document.getElementById(id);
    if (!fields[id]) return false;
  }
  if (!links.length) return false;
  // All destinations are reconstructed from the fixed official repository base
  // and verified stable tag, not taken directly from untrusted API URL strings.
  for (const link of links) link.href = release.dmgURL;
  fields["release-version"].textContent = "macOS " + release.tag;
  fields["release-build"].textContent = "Latest release";
  fields["release-platform"].textContent = "Windows v1.2.0 preview • x64 / ARM64";
  fields["release-size"].textContent = release.size < 1000000 ? Math.ceil(release.size / 1000) + " KB" : (release.size / 1000000).toFixed(1) + " MB";
  fields.digest.textContent = release.digest;
  fields["verify-command"].textContent = "shasum -a 256 " + release.filename;
  fields["digest-link"].href = release.checksumURL;
  fields["signature-link"].href = release.signatureURL;
  fields["release-status"].textContent = "Latest published macOS release " + release.tag + " · verify the hash before opening.";
  return true;
}
async function refreshRelease() {
  const label = document.getElementById("release-status");
  if (!label || typeof fetch !== "function" || typeof AbortController !== "function") return;
  const controller = new AbortController();
  const deadline = window.setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(releaseEndpoint, {
      credentials: "omit", cache: "no-store", redirect: "error", referrerPolicy: "no-referrer",
      signal: controller.signal, headers: { Accept: "application/vnd.github+json" }
    });
    if (response.status === 403 || response.status === 429) {
      label.textContent = `GitHub rate-limited the check · published macOS ${fallbackVersion} and Windows v1.2.0 links retained.`;
      return;
    }
    if (!response.ok || response.url !== releaseEndpoint) throw new Error("Release metadata unavailable");
    const data = await response.json();
    const next = releaseMetadata(data);
    if (next && applyRelease(next)) return;
    const current = readReleaseRecord(data);
    label.textContent = current && current.tag === fallbackVersion &&
      current.digest === fallbackDigest
      ? `Up to date · published macOS ${fallbackVersion} and Windows v1.2.0 links retained.`
      : `No complete newer stable release · published macOS ${fallbackVersion} and Windows v1.2.0 links retained.`;
  } catch (error) {
    label.textContent = error && error.name === "AbortError"
      ? `GitHub check timed out · published macOS ${fallbackVersion} and Windows v1.2.0 links retained.`
      : `Offline or GitHub unavailable · published macOS ${fallbackVersion} and Windows v1.2.0 links retained.`;
  } finally {
    window.clearTimeout(deadline);
  }
}
refreshRelease();

if (/^Win/i.test(navigator.userAgentData?.platform || navigator.platform || "") || /Windows NT/i.test(navigator.userAgent)) {
  const win = document.getElementById("win-cta"), mac = document.getElementById("mac-cta");
  if (win && mac) { mac.before(win); win.className = "primary button"; win.textContent = "Download for Windows (x64 Installer)"; mac.className = "secondary button"; }
}
