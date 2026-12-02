/* Shared answer-explanation renderer for the IoT quiz pages (Nhà làm, External).
   Question fields used:
     e  : overall explanation (HTML)            n  : extra note (HTML)
     r  : source refs for the whole question    x  : per-option explanations, aligned with q.o (HTML)
     xr : per-option source refs, aligned with q.o
     k  : "Kiến thức liên hệ" (HTML)            b  : "Bẫy trắc nghiệm" (HTML)
   A ref is "doc:page", several are joined with ";" — e.g. "c3:54;af:12". */
(function () {
  const DOC_LABEL = {
    c1: "Slide Chương 1", c2: "Slide Chương 2", c3: "Slide Chương 3", c4: "Slide Chương 4",
    tk1: "Tài liệu tham khảo C1", tl3: "Tài liệu Chương 3", af: "Al-Fuqaha (IEEE 2015)",
    cb: "Giáo trình Kỹ thuật cảm biến", ds: "Hướng dẫn đọc Datasheet"
  };
  const css = `
.explain .xrefs{margin-top:8px}
.xref{display:inline-flex;align-items:center;gap:4px;margin:2px 6px 2px 0;padding:1px 8px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--accent);font-size:12px;font-weight:600;text-decoration:none;white-space:nowrap}
.xref:hover{border-color:var(--accent)}
.xa{margin-top:14px}
.xa-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:8px}
.xa-h b{font-size:15px}
.xa-h span{font-size:12px;color:var(--muted)}
.xo{border:1px solid var(--line);border-left:4px solid var(--line);border-radius:10px;padding:10px 14px;margin-bottom:8px;background:var(--surface)}
.xo.c{border-left-color:var(--ok);background:var(--ok-soft)}
.xo.w{border-left-color:var(--bad);background:var(--bad-soft)}
.xo-h{display:flex;align-items:center;gap:8px;margin-bottom:2px}
.xo-h b{font-size:15px}
.xo .tag{font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--muted)}
.xo.c .tag{color:var(--ok)} .xo.w .tag{color:var(--bad)}
.xo-o{font-weight:600;margin-bottom:3px;overflow-wrap:anywhere}
.xo-o.code{font-family:var(--font-mono);font-size:13px;white-space:pre-wrap}
.xo-e{font-size:14px;color:var(--fg)}
.xo-e code,.xk code,.xb code{font-family:var(--font-mono);font-size:12.5px;background:var(--surface-2);border:1px solid var(--line);padding:0 4px;border-radius:4px}
.xo .xrefs{margin-top:4px}
.xk,.xb{margin-top:10px;border-radius:10px;padding:10px 14px;font-size:14px}
.xk{background:var(--accent-soft);border:1px solid color-mix(in srgb,var(--accent) 35%,transparent)}
.xb{background:color-mix(in srgb,var(--warn) 12%,var(--surface));border:1px solid color-mix(in srgb,var(--warn) 40%,transparent)}
.xk>b,.xb>b{display:block;margin-bottom:3px;font-size:13px}
.xk>b{color:var(--accent)} .xb>b{color:var(--warn)}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function refHTML(r) {
    if (!r) return "";
    return r.split(";").filter(Boolean).map(x => {
      const [d, p] = x.split(":");
      const label = (DOC_LABEL[d] || d) + (p ? " · tr." + p : "");
      return `<a class="xref" href="tai-lieu.html#${d}-${p || 1}" target="_blank" rel="noopener" title="Mở tài liệu ở trang này">📄 ${label}</a>`;
    }).join("");
  }

  window.explainHTML = function (q, ord, picked, LETTERS, esc) {
    const ok = picked === q.a, letter = LETTERS[ord.indexOf(q.a)].toUpperCase();
    let h = `<div class="explain ${ok ? "ok" : "bad"}"><div class="verdict">${ok ? "✓ Chính xác!" : "✗ Chưa đúng. Đáp án đúng là " + letter + "."}</div>`;
    h += q.e || ("Đáp án: <b>" + esc(q.o[q.a]) + "</b>");
    if (q.n) h += `<div class="note">Lưu ý: ${q.n}</div>`;
    if (q.r) h += `<div class="xrefs">${refHTML(q.r)}</div>`;
    h += `</div>`;
    if (q.x) {
      h += `<div class="xa"><div class="xa-h"><b>Phân tích từng phương án</b><span>theo thứ tự đang hiển thị</span></div>`;
      ord.forEach((oi, k) => {
        const c = oi === q.a, p = oi === picked;
        const tag = c ? (p ? "✓ Đáp án cần chọn · Bạn đã chọn" : "✓ Đáp án cần chọn") : (p ? "Không chọn · Bạn đã chọn" : "Không chọn");
        h += `<div class="xo ${c ? "c" : p ? "w" : ""}"><div class="xo-h"><b>${LETTERS[k].toUpperCase()}.</b><span class="tag">${tag}</span></div>`
          + `<div class="xo-o${q.code ? " code" : ""}">${esc(q.o[oi])}</div><div class="xo-e">${q.x[oi] || ""}</div>`
          + (q.xr && q.xr[oi] ? `<div class="xrefs">${refHTML(q.xr[oi])}</div>` : "") + `</div>`;
      });
      h += `</div>`;
    }
    if (q.k) h += `<div class="xk"><b>Kiến thức liên hệ</b>${q.k}</div>`;
    if (q.b) h += `<div class="xb"><b>Bẫy trắc nghiệm / cách loại nhiễu</b>${q.b}</div>`;
    return h;
  };
})();
