/* ==== Tema BUNPOU (hijau) ==== */
.bp-item { display:flex; align-items:center; justify-content:space-between; width:88%; max-width:320px; margin:0 auto 10px; padding:13px 14px; background:#ecfdf5; border:1px solid #a7f3d0; border-radius:12px; color:#047857; font-weight:700; font-size:15px; cursor:pointer; text-align:left; user-select:none; }
.bp-item:active { background:#d1fae5; }
.bp-item small { display:block; font-weight:500; color:#6b7280; font-size:12px; margin-top:2px; }
.bp-dots { display:flex; gap:6px; justify-content:center; margin:6px 0 12px; }
.bp-dot { width:34px; height:5px; border-radius:3px; background:#d1d5db; }
.bp-dot.on { background:#10b981; }
.bp-box { background:#fff; border:1px solid #d1fae5; border-radius:14px; padding:14px; margin-bottom:10px; text-align:left; font-size:14px; line-height:1.6; color:#334155; }
.bp-rumus { font-size:22px; font-weight:700; text-align:center; padding:18px 10px; background:#ecfdf5; border-radius:14px; color:#065f46; margin-bottom:10px; letter-spacing:1px; }
.bp-part { color:#e11d48; background:#ffe4e6; border-radius:6px; padding:0 6px; }
.bp-tip { background:#fffbeb; border:1px solid #fde68a; }
.bp-warn { background:#fef2f2; border:1px solid #fecaca; }
.bp-ex { display:flex; gap:8px; align-items:flex-start; }
.bp-ex .jp { font-size:17px; font-weight:600; color:#111827; }
.bp-ex .id { color:#059669; font-size:14px; margin-top:4px; }
.bp-img { display:block; max-width:100%; height:auto; border-radius:12px; margin:0 auto 10px; }
.bp-imgerr { text-align:center; font-size:12px; color:#9ca3af; margin-bottom:10px; }
.bp-say { flex:none; width:auto !important; margin:0 !important; padding:6px 10px !important; background:#10b981 !important; border-radius:10px !important; font-size:14px !important; box-shadow:none !important; }
.bp-nav { display:flex; gap:10px; justify-content:center; margin-top:8px; }
.bp-nav button { width:auto !important; margin:0 !important; padding:10px 20px !important; font-size:14px !important; }
.bp-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px; }
.bp-opt { display:flex; align-items:center; justify-content:center; width:100% !important; max-width:none !important; min-height:64px; margin:0 !important; padding:10px !important; font-size:20px !important; background:#fff !important; color:#047857 !important; border:2px solid #a7f3d0 !important; border-radius:14px !important; box-shadow:none !important; text-align:center; }
.bp-opt.ok { background:#d1fae5 !important; border-color:#10b981 !important; }
.bp-opt.no { background:#fee2e2 !important; border-color:#ef4444 !important; color:#b91c1c !important; }
.bp-chips { display:flex; flex-wrap:wrap; gap:8px; justify-content:center; min-height:44px; padding:8px; border-radius:12px; margin-bottom:10px; }
.bp-chips.ans { background:#f0fdf4; border:2px dashed #a7f3d0; }
.bp-chip { background:#10b981; color:#fff; padding:8px 12px; border-radius:10px; font-size:16px; font-weight:600; cursor:pointer; user-select:none; }
.bp-fb { text-align:center; font-weight:700; margin:8px 0; }
.bp-chip.tk { background:#fff; color:#065f46; border:2px solid #a7f3d0; font-size:20px; }
.bp-chip.tk.ok { background:#d1fae5; border-color:#10b981; }
.bp-chip.tk.no { background:#fee2e2; border-color:#ef4444; color:#b91c1c; }
.bp-inwrap { display:flex; justify-content:center; width:100%; margin:0 0 12px; }
.bp-input { box-sizing:border-box !important; display:block !important; width:min(260px,80%) !important; max-width:none !important; margin:0 auto !important; padding:12px !important; font-size:20px !important; text-align:center !important; border:2px solid #a7f3d0 !important; border-radius:12px !important; outline:none; }
.bp-input:focus { border-color:#10b981; }
.bp-blank { color:#9ca3af; font-weight:600; }
.bp-hira { font-size:13px; font-weight:500; color:#6b7280; margin-top:6px; }
.bp-item.choukai { background:#eff6ff; border-color:#bfdbfe; color:#1d4ed8; margin-top:16px; }
.bp-item.choukai:active { background:#dbeafe; }
.ck-player { display:flex; align-items:center; gap:10px; background:#eff6ff; border:1px solid #bfdbfe; border-radius:14px; padding:10px 12px; user-select:none; }
.ck-play { flex:none; width:44px !important; height:44px; margin:0 !important; padding:0 !important; border-radius:50% !important; background:#3b82f6 !important; color:#fff !important; font-size:16px !important; line-height:44px; box-shadow:none !important; border:none !important; }
.ck-bar { flex:1; height:10px; background:#dbeafe; border-radius:5px; cursor:pointer; overflow:hidden; }
.ck-fill { height:100%; width:0; background:#3b82f6; border-radius:5px; }
.ck-time { flex:none; min-width:58px; text-align:right; font-size:12px; color:#475569; font-variant-numeric:tabular-nums; }
.ck-spd { flex:none; width:auto !important; margin:0 !important; padding:4px 8px !important; border-radius:8px !important; background:#fff !important; color:#1d4ed8 !important; border:1px solid #bfdbfe !important; font-size:12px !important; font-weight:700 !important; box-shadow:none !important; }
.bp-cat { font-weight:500; color:#6b7280; font-size:13px; margin-top:6px; }
/* ==== Rekap Bunpou Lainnya ==== */
/* ==== Rekap: bagian atas dikunci (sticky) ==== */
@media not all and (orientation: landscape) and (max-height: 500px) { #bunpou-page.rk-aktif { overflow: visible; overflow-x: clip; } }
#bunpou-page.rk-aktif > .page-header { position:sticky; top:0; z-index:6; margin:0 -20px; padding:12px 20px 8px; background:rgba(238,244,252,.97); -webkit-backdrop-filter:blur(8px); backdrop-filter:blur(8px); border-radius:18px 18px 0 0; }
.rk-sticky { position:sticky; top:calc(var(--bp-hh, 58px) - 1px); z-index:5; margin:0 -20px 4px; padding:2px 20px 0; background:rgba(238,244,252,.97); -webkit-backdrop-filter:blur(8px); backdrop-filter:blur(8px); box-shadow:0 6px 8px -6px rgba(15,23,42,.18); }
.rk-sticky .rk-chips { margin-bottom:6px; }
.bp-sep { width:88%; max-width:320px; height:1px; margin:16px auto 14px; background:#d1d5db; border:0; }
.bp-item.rekap { margin-bottom:0; }
.rk-chips { display:flex; gap:8px; overflow-x:auto; -webkit-overflow-scrolling:touch; padding:2px 2px 10px; margin:0 0 12px; scrollbar-width:thin; scrollbar-color:#6ee7b7 #ecfdf5; }
.rk-chips::-webkit-scrollbar { height:6px; }
.rk-chips::-webkit-scrollbar-track { background:#ecfdf5; border-radius:3px; }
.rk-chips::-webkit-scrollbar-thumb { background:#6ee7b7; border-radius:3px; }
.rk-chip { flex:none; display:inline-flex; align-items:center; gap:6px; padding:8px 14px; border-radius:999px; background:#ecfdf5; border:1px solid #a7f3d0; color:#047857; font-size:14px; font-weight:700; white-space:nowrap; cursor:pointer; user-select:none; }
.rk-chip:active { background:#d1fae5; }
.rk-chip.on { background:#10b981; border-color:#10b981; color:#fff; }
.rk-chip small { font-weight:600; font-size:11px; opacity:.75; }
.rk-group { width:92%; max-width:340px; margin:14px auto 8px; padding-left:8px; border-left:3px solid #10b981; font-size:13px; font-weight:700; color:#065f46; text-align:left; }
.rk-card { width:92%; max-width:340px; margin:0 auto 10px; background:#fff; border:1px solid #d1fae5; border-radius:14px; padding:12px 14px; text-align:left; }
.rk-top { display:flex; align-items:baseline; gap:8px; }
.rk-no { flex:none; min-width:22px; height:22px; line-height:22px; text-align:center; border-radius:11px; background:#d1fae5; color:#047857; font-size:12px; font-weight:700; }
.rk-bp { font-size:17px; font-weight:700; color:#065f46; }
.rk-arti { margin:4px 0 0 30px; font-size:14px; color:#475569; }
.rk-ex { display:flex; gap:8px; align-items:flex-start; margin-top:10px; padding:10px; background:#f0fdf4; border-radius:10px; }
.rk-ex .jp { font-size:16px; font-weight:600; color:#111827; line-height:1.5; }
.rk-ex .id { font-size:13px; color:#059669; margin-top:3px; }
.rk-ex .jp.furi { line-height:2.15; }
.rk-ex .jp rt { font-size:.52em; font-weight:500; color:#059669; letter-spacing:0; }
.rk-yomi { font-size:12px; font-weight:500; color:#059669; line-height:1.4; }
.rk-tools { display:flex; justify-content:flex-end; width:100%; margin:0 0 10px; }
.rk-furi { display:inline-block; padding:5px 12px; border-radius:999px; background:#fff; border:1px solid #a7f3d0; color:#047857; font-size:12px; font-weight:700; cursor:pointer; user-select:none; }
.rk-furi:active { background:#d1fae5; }
.rk-furi.on { background:#10b981; border-color:#10b981; color:#fff; }
.rk-hint.err { background:#fef2f2; border-color:#fecaca; color:#b91c1c; }
.rk-hint { width:92%; max-width:340px; margin:0 auto 10px; padding:8px 12px; border-radius:10px; background:#fffbeb; border:1px solid #fde68a; font-size:12px; color:#92400e; text-align:left; }
/* ==== Bunpou N2 ==== */
.bp-item.n2-menu { margin-top:10px; background:#fff1f2; border-color:#fecdd3; color:#be123c; }
.bp-item.n2-menu:active { background:#ffe4e6; }
.n2-tools { gap:8px; align-items:center; }
.n2-cari { flex:1; min-width:0; box-sizing:border-box !important; width:auto !important; max-width:none !important; margin:0 !important; padding:7px 12px !important; border-radius:999px !important; border:1px solid rgba(16,185,129,.45) !important; background:rgba(16,185,129,.08) !important; color:inherit !important; font-size:13px !important; outline:none; box-shadow:none !important; }
.n2-cari:focus { border-color:#10b981 !important; }
.n2-head { cursor:pointer; user-select:none; }
.n2-arrow { flex:none; font-size:14px; color:#10b981; }
.n2-mini { font-size:12px; opacity:.75; cursor:pointer; }
.n2-bahas { margin:8px 0 0; padding:10px; border-radius:10px; background:rgba(245,158,11,.10); border:1px solid rgba(245,158,11,.35); font-size:13px; line-height:1.65; }
.rk-ex .n2-k { min-width:20px; height:20px; line-height:20px; font-size:11px; margin-top:2px; }
