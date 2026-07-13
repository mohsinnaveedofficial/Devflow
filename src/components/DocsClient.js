"use client";
import {
  ChevronDown,
  ChevronRight,
  Dot,
  Hash,
  MoreHorizontal,
  Plus,
  Search,
  StarIcon,
} from "lucide-react";
import React, { useState } from "react";

function DocsClient({ intialDoc }) {
  const [docs, setDocs] = useState(intialDoc);
  const [active, setActive] = useState(intialDoc[1] ?? intialDoc[0]);
  const [expanded, setExpanded] = useState(new Set());
  const [search, setSearch] = useState("");

  const toggleExpand = (id) => {
    setExpanded((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  // Treat both null and undefined as "root"
  const childrenOf = (parent) =>
    docs.filter((ch) => (parent == null ? ch.parent == null : ch.parent === parent));

  // ---- Create pages ----
  const addPage = (parent = null) => {
    const title = window.prompt("Page title:");
    if (!title) return;

    const newDoc = {
      id: crypto.randomUUID(),
      t: title,
      icon: "📄",
      parent,
      tags: [],
      body: "",
    };

    setDocs((prev) => [...prev, newDoc]);
    setActive(newDoc);

    // auto-expand the parent so the new page is visible
    if (parent != null) {
      setExpanded((prev) => new Set(prev).add(parent));
    }
  };

  // ---- Update the active doc's title (keeps docs + active in sync) ----
  const updateTitle = (value) => {
    setActive((prev) => ({ ...prev, t: value }));
    setDocs((prev) =>
      prev.map((d) => (d.id === active.id ? { ...d, t: value } : d))
    );
  };

  const renderNode = (doc, dep = 0) => {
    const children = childrenOf(doc.id);
    const hasChildren = children.length > 0;
    const isOpen = expanded.has(doc.id);
    const isActive = active?.id === doc.id;

    return (
      <div key={doc.id}>
        <div
          className={`flex items-center group gap-2 text-sm rounded-md hover:bg-surface ${
            isActive ? "bg-surface text-foreground" : "text-muted-foreground"
          }`}
          style={{ paddingLeft: 4 + dep * 12 }}
        >
          {hasChildren ? (
            <button
              className="text-muted-foreground hover:text-foreground"
              onClick={(e) => {
                e.stopPropagation();
                toggleExpand(doc.id);
              }}
            >
              {isOpen ? (
                <ChevronDown className="size-4" />
              ) : (
                <ChevronRight className="size-4" />
              )}
            </button>
          ) : (
            // spacer so leaf nodes line up with expandable ones
            <span className="size-4 shrink-0" />
          )}

          <button
            onClick={() => setActive(doc)}
            className="flex-1 text-left text-sm py-1.5 truncate"
          >
            <span className="mr-2">{doc.icon}</span>
            {doc.t}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              addPage(doc.id);
            }}
            className="size-5 grid place-items-center opacity-0 group-hover:opacity-100 hover:bg-surface-2 rounded mr-1"
            title="Add sub-page"
          >
            <Plus className="size-3" />
          </button>
        </div>

        {isOpen && children.map((child) => renderNode(child, dep + 1))}
      </div>
    );
  };

  // simple search filter for the sidebar
  const visibleRoots = search.trim()
    ? docs.filter((d) =>
        d.t.toLowerCase().includes(search.trim().toLowerCase())
      )
    : childrenOf(null);

  return (
    <div className="flex">
      {/* ---------- Sidebar ---------- */}
      <div className="glass min-h-screen w-64 px-4">
        <button
          onClick={() => addPage(null)}
          className="text-muted-foreground w-full text-start text-xs rounded-md mt-5 mb-6 flex items-center hover:text-foreground hover:bg-surface pl-4 pr-6 py-2"
        >
          <Plus className="size-2.5 mr-2" /> New Page
        </button>

        <div className="relative mb-3">
          <div className="flex items-center justify-center h-full w-6 absolute top-0 left-1.5">
            <Search className="size-3 text-muted-foreground" />
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-full border border-border rounded-md px-4 py-1 pl-7 text-sm text-muted-foreground focus:outline-none focus:ring-1 focus:ring-violet/50 bg-surface-2/60"
          />
        </div>

        {visibleRoots.map((d) =>
          search.trim() ? renderNode(d, 0) : renderNode(d)
        )}
      </div>

      <div className="w-full flex items-start justify-center mt-10">
        <div className="w-full max-w-3xl mx-auto px-6 lg:px-10 py-10">
          <div className="text-muted-foreground gap-1 text-sm flex items-center">
            <span>Engineering</span>
            <ChevronRight className="size-3 mt-0.5" />
            <span>{active?.t}</span>
          </div>

          <div className="flex items-start gap-3 mb-4 mt-6">
            <div className="size-12 bg-gradient-to-br rounded-xl text-2xl from-violet/30 to-electric/30 grid place-items-center">
              {active?.icon}
            </div>

            <div className="space-y-3 flex-1">
              <input
                value={active?.t ?? ""}
                onChange={(e) => updateTitle(e.target.value)}
                className="w-full bg-transparent font-display text-4xl font-semibold tracking-tight focus:outline-none"
              />
              <div className="text-xs flex items-center gap-5">
                <div className="flex gap-2 items-center">
                  <div className="bg-gradient-to-br p-1 text-xs font-semibold from-violet to-electric rounded-full flex items-center">
                    AK
                  </div>
                  <div className="text-muted-foreground">Ava Akim</div>
                </div>
                <Dot className="size-2" />
                <div className="flex items-center gap-5 text-muted-foreground">
                  {active?.tags?.map((t) => (
                    <span key={t} className="flex items-center gap-1">
                      <Hash className="size-3" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="hover:bg-surface rounded-md p-2">
                <StarIcon className="size-5" />
              </button>
              <button className="hover:bg-surface rounded-md p-2">
                <MoreHorizontal className="size-5" />
              </button>
            </div>
          </div>

          <div className="w-full pt-4">
            <textarea value={active.body} onChange={e=>updateBody(e.target.value)}
              className="w-full min-h-[50vh] bg-transparent text-sm leading-relaxed focus:outline-none resize-none font-mono"/>
        </div>
          

        </div>
      </div>
    </div>
  );
}

export default DocsClient;