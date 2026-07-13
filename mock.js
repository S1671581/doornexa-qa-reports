/*
 * FilterableTable — addresses Sheena's design feedback on the overdue tile:
 *   (1) a location/property filter dropdown for quick navigation instead of scrolling
 *   (2) show-more pagination instead of a hard cap of 5 rows
 * Reusable across any list-heavy table (overdue, payments, maintenance, etc).
 */
import React from "react";
import { t } from "../../lib/tokens.js";
import { Table } from "./index.jsx";
import { Icon } from "./Icon.jsx";

export function FilterableTable({
  columns,
  rows,
  filterKey = "property",       // which field the dropdown filters on
  filterLabel = "All locations",
  filterOptions = null,         // explicit options; else derived from rows
  pageSize = 5,                 // how many to show before "show more"
  empty = "No records.",
  searchable = false,
}) {
  const [filter, setFilter] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [shownCount, setShownCount] = React.useState(pageSize);

  const options = React.useMemo(
    () => filterOptions || Array.from(new Set(rows.map((r) => r[filterKey]).filter(Boolean))).sort(),
    [rows, filterKey, filterOptions]
  );

  const filtered = React.useMemo(() => {
    let out = rows;
    if (filter) out = out.filter((r) => r[filterKey] === filter);
    if (searchable && query) {
      const q = query.toLowerCase();
      out = out.filter((r) => Object.values(r).some((v) => String(v).toLowerCase().includes(q)));
    }
    return out;
  }, [rows, filter, filterKey, query, searchable]);

  React.useEffect(() => { setShownCount(pageSize); }, [filter, query, pageSize]);

  const visible = filtered.slice(0, shownCount);
  const remaining = filtered.length - visible.length;

  return (
    <div>
      {/* controls */}
      <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "12px 14px", borderBottom: `1px solid ${t.border}`, flexWrap: "wrap" }}>
        <div style={{ position: "relative" }}>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label={filterLabel}
            style={{
              appearance: "none", WebkitAppearance: "none",
              height: 34, padding: "0 32px 0 12px", fontSize: 13, fontFamily: "inherit", fontWeight: 500,
              border: `1px solid ${filter ? t.primary : t.border}`, borderRadius: t.r,
              background: filter ? t.primary50 : t.surface, color: filter ? t.primary : t.text, cursor: "pointer",
            }}
          >
            <option value="">{filterLabel}</option>
            {options.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          <span style={{ position: "absolute", right: 10, top: 9, pointerEvents: "none", color: t.textTer }}>
            <Icon name="chevron-down" size={15} />
          </span>
        </div>

        {searchable && (
          <div style={{ position: "relative", flex: 1, minWidth: 160, maxWidth: 280 }}>
            <span style={{ position: "absolute", left: 10, top: 9, color: t.textTer }}><Icon name="search" size={15} /></span>
            <input
              value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search…"
              style={{ width: "100%", height: 34, padding: "0 12px 0 32px", fontSize: 13, fontFamily: "inherit", border: `1px solid ${t.border}`, borderRadius: t.r, background: t.surface, color: t.text }}
            />
          </div>
        )}

        <span style={{ marginLeft: "auto", fontSize: 12.5, color: t.textTer }}>
          {filtered.length} {filtered.length === 1 ? "result" : "results"}
          {filter ? ` in ${filter}` : ""}
        </span>
      </div>

      <Table columns={columns} rows={visible} empty={empty} />

      {remaining > 0 && (
        <div style={{ padding: "12px 14px", borderTop: `1px solid ${t.border}`, textAlign: "center" }}>
          <button
            onClick={() => setShownCount((c) => c + pageSize)}
            style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: t.r, padding: "7px 16px", cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "inherit", color: t.primary }}
          >
            Show {Math.min(pageSize, remaining)} more ({remaining} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
