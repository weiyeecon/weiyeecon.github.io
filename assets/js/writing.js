// The HTML already contains the complete archive, newest first.
(() => {
  const archive = document.querySelector(".writing-archive");
  if (!archive) return;
  const tools = archive.querySelector(".writing-tools");
  const list = archive.querySelector("#writing-items");
  const filter = tools.querySelector("#writing-topic");
  const sort = tools.querySelector("#writing-sort");
  const count = tools.querySelector("#writing-count");
  const views = [...tools.querySelectorAll("button[data-view]")];
  const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });
  const entries = [...list.children].map((node) => ({
    node,
    title: node.querySelector("h2").textContent.trim(),
    date: node.querySelector("time")?.dateTime || "",
    topics: [...node.querySelectorAll(".writing-tag")].map((tag) => tag.textContent.trim()),
  }));

  const availableTopics = [...new Set(entries.flatMap((entry) => entry.topics))].sort(collator.compare);
  for (const topic of availableTopics) filter.add(new Option(topic, topic));

  // ISO dates sort chronologically without locale or time-zone conversions.
  function compareDate(a, b, oldest = false) {
    if (!a.date || !b.date) return Number(!a.date) - Number(!b.date);
    return oldest ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
  }

  function update() {
    const ordered = [...entries].sort((a, b) => {
      const titles = collator.compare(a.title, b.title);
      if (sort.value === "title") return titles || compareDate(a, b);
      if (sort.value === "topic") return collator.compare(a.topics[0], b.topics[0]) || compareDate(a, b) || titles;
      return compareDate(a, b, sort.value === "oldest") || titles;
    });
    let visible = 0;
    for (const entry of ordered) {
      entry.node.hidden = !!filter.value && !entry.topics.includes(filter.value);
      if (!entry.node.hidden) visible++;
    }
    list.append(...ordered.map((entry) => entry.node));
    count.textContent = visible === 1 ? "1 article" : String(visible) + " articles";
  }

  const viewKey = "wei-ye-writing-view";
  function setView(value) {
    list.dataset.view = value === "list" ? "list" : "grid";
    for (const button of views) button.setAttribute("aria-pressed", String(button.dataset.view === list.dataset.view));
  }
  let initialView = "grid";
  try {
    initialView = localStorage.getItem(viewKey) || initialView;
  } catch {
    // The view controls also work when storage is unavailable.
  }
  setView(initialView);
  for (const button of views) {
    button.addEventListener("click", () => {
      setView(button.dataset.view);
      try {
        localStorage.setItem(viewKey, list.dataset.view);
      } catch {
        // Keep the current page's view.
      }
    });
  }
  filter.addEventListener("change", update);
  sort.addEventListener("change", update);
  update();
  tools.hidden = false;
})();
