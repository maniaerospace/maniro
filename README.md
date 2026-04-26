<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>Patent Portal — MANI Research</title>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300;0,400;0,600;0,700;0,800;1,400&family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400&family=Source+Code+Pro:wght@400;500&display=swap" rel="stylesheet"/>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"/>
<style>
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
:root{
  --bg0:#04091a;--bg1:#070d21;--bg2:#0b1230;
  --glass:rgba(255,255,255,0.03);--glass2:rgba(255,255,255,0.06);
  --border:rgba(255,255,255,0.07);--border2:rgba(0,120,215,0.4);
  --blue:#0078d7;--blue2:#3399ff;--blue3:#66b8ff;--navy:#003087;
  --gold:#d4a017;--gold2:#f0c040;
  --green:#22c55e;--amber:#f59e0b;--rose:#ef4444;--teal:#06b6d4;--violet:#8b5cf6;
  --t0:#fff;--t1:#d8dff0;--t2:#8892b4;--t3:#3d4870;
  --sans:'Open Sans',sans-serif;--serif:'Merriweather',Georgia,serif;--mono:'Source Code Pro',monospace;
  --nav:68px;--r:12px;--r2:8px;
}
html{scroll-behavior:smooth}
body{font-family:var(--sans);background:var(--bg0);color:var(--t1);min-height:100vh;overflow-x:hidden;font-size:15px}
body::before{content:'';position:fixed;inset:0;background-image:linear-gradient(rgba(0,120,215,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,120,215,0.025) 1px,transparent 1px);background-size:48px 48px;pointer-events:none;z-index:0}
.bg-glow{position:fixed;border-radius:50%;filter:blur(140px);pointer-events:none;z-index:0}
.bg-glow1{width:700px;height:600px;background:radial-gradient(circle,rgba(0,48,135,0.18),transparent 70%);top:-200px;left:-150px}
.bg-glow2{width:600px;height:500px;background:radial-gradient(circle,rgba(0,120,215,0.1),transparent 70%);bottom:-100px;right:-100px}

/* NAV */
nav{position:fixed;top:0;left:0;right:0;height:var(--nav);z-index:1000;display:flex;align-items:center;padding:0 32px;gap:18px;background:rgba(4,9,26,0.9);backdrop-filter:blur(20px);border-bottom:1px solid var(--border)}
nav::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--navy),var(--blue),var(--blue2))}
.nav-logo{display:flex;align-items:center;gap:10px;text-decoration:none;flex-shrink:0}
.nav-logo img{width:42px;height:42px;object-fit:contain;filter:drop-shadow(0 0 12px rgba(0,120,215,0.5))}
.nav-logo-name{font-weight:800;font-size:1.05rem;color:#fff}
.nav-logo-sub{font-size:0.56rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:var(--blue3)}
.nav-links{display:flex;align-items:center;gap:1px;list-style:none}
.nav-links a{color:var(--t2);font-size:0.82rem;font-weight:600;text-decoration:none;padding:7px 12px;border-radius:6px;transition:all 0.2s;white-space:nowrap}
.nav-links a:hover,.nav-links a.active{color:#fff;background:var(--glass2)}
.nav-links a.active{color:var(--blue2)}
.nav-sep{flex:1}
.nav-search{position:relative}
.nav-search input{width:180px;background:var(--glass);border:1px solid var(--border);border-radius:7px;padding:7px 12px 7px 32px;color:#fff;font-size:0.8rem;font-family:var(--sans);outline:none;transition:all 0.2s}
.nav-search input:focus{border-color:var(--border2);width:210px}
.nav-search i{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--t3);font-size:11px}
.api-badge{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:50px;font-size:0.63rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;border:1px solid;white-space:nowrap}
.api-badge.online{background:rgba(34,197,94,0.08);border-color:rgba(34,197,94,0.25);color:#4ade80}
.api-badge.offline{background:rgba(100,120,200,0.06);border-color:rgba(100,120,200,0.15);color:var(--t2)}
.api-badge .dot{width:5px;height:5px;border-radius:50%;background:currentColor;animation:blink 2s infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}

/* BUTTONS */
.btn{display:inline-flex;align-items:center;gap:7px;padding:8px 18px;border-radius:7px;font-family:var(--sans);font-weight:700;font-size:0.81rem;cursor:pointer;text-decoration:none;transition:all 0.2s;border:none;letter-spacing:0.01em;white-space:nowrap}
.btn-primary{background:linear-gradient(135deg,var(--blue),#0054a8);color:#fff;box-shadow:0 3px 14px rgba(0,120,215,0.28)}
.btn-primary:hover{transform:translateY(-1px);box-shadow:0 6px 22px rgba(0,120,215,0.42)}
.btn-ghost{background:transparent;border:1px solid var(--border);color:var(--t1)}
.btn-ghost:hover{border-color:rgba(0,120,215,0.35);background:rgba(0,120,215,0.06);color:#fff}
.btn-outline{background:transparent;border:1px solid rgba(0,120,215,0.4);color:var(--blue2)}
.btn-outline:hover{background:rgba(0,120,215,0.09)}
.btn-sm{padding:6px 13px;font-size:0.77rem}
.btn-xs{padding:4px 10px;font-size:0.72rem}
.btn-danger{background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.25);color:#f87171}
.btn-danger:hover{background:rgba(239,68,68,0.2)}
.btn-success{background:rgba(34,197,94,0.12);border:1px solid rgba(34,197,94,0.25);color:#4ade80}
.btn-success:hover{background:rgba(34,197,94,0.2)}
.btn-admin{background:rgba(0,120,215,0.1);border:1px solid rgba(0,120,215,0.28);color:var(--blue2)}
.btn-admin:hover{background:rgba(0,120,215,0.18)}
.btn-amber{background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.25);color:#fbbf24}
.btn-violet{background:rgba(139,92,246,0.12);border:1px solid rgba(139,92,246,0.25);color:#a78bfa}

/* LAYOUT */
.wrap{max-width:1280px;margin:0 auto;padding:0 40px}
.page-top{padding-top:calc(var(--nav) + 48px)}
.section{position:relative;z-index:1;padding:64px 0}
.section-head{margin-bottom:36px}
.section-head.center{text-align:center}
.eyebrow{display:inline-flex;align-items:center;gap:6px;font-size:0.67rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--blue2);margin-bottom:9px}
.section-title{font-family:var(--serif);font-size:clamp(1.5rem,2.5vw,2.2rem);font-weight:700;color:#fff;letter-spacing:-0.01em;line-height:1.2}
.section-sub{font-size:0.87rem;color:var(--t2);margin-top:9px;line-height:1.75;font-weight:300}
.section-sub.center{max-width:540px;margin-left:auto;margin-right:auto}
hr.divider{border:none;height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent);margin:0 40px}

/* CARDS */
.card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);transition:all 0.25s}
.card:hover{border-color:rgba(0,120,215,0.22);transform:translateY(-3px);box-shadow:0 14px 40px rgba(0,48,135,0.18)}
.card-top-bar::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--blue),var(--blue2));border-radius:var(--r) var(--r) 0 0}

/* BADGES */
.badge{display:inline-flex;align-items:center;padding:2px 9px;border-radius:4px;font-size:0.68rem;font-weight:700;letter-spacing:0.03em}
.badge-blue{background:rgba(0,120,215,0.12);color:var(--blue2);border:1px solid rgba(0,120,215,0.2)}
.badge-green{background:rgba(34,197,94,0.1);color:#4ade80;border:1px solid rgba(34,197,94,0.18)}
.badge-amber{background:rgba(245,158,11,0.1);color:#fbbf24;border:1px solid rgba(245,158,11,0.18)}
.badge-rose{background:rgba(239,68,68,0.1);color:#f87171;border:1px solid rgba(239,68,68,0.18)}
.badge-gray{background:rgba(255,255,255,0.04);color:var(--t2);border:1px solid var(--border)}
.badge-violet{background:rgba(139,92,246,0.12);color:#a78bfa;border:1px solid rgba(139,92,246,0.2)}
.badge-teal{background:rgba(6,182,212,0.1);color:#22d3ee;border:1px solid rgba(6,182,212,0.18)}
.badge-gold{background:rgba(212,160,23,0.12);color:#fbbf24;border:1px solid rgba(212,160,23,0.2)}

/* FORMS */
.form-group{margin-bottom:15px}
.form-group label{display:block;font-size:0.71rem;font-weight:700;color:var(--t2);margin-bottom:6px;letter-spacing:0.04em;text-transform:uppercase}
.form-control{width:100%;background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:8px;padding:11px 14px;color:#fff;font-family:var(--sans);font-size:0.84rem;outline:none;transition:all 0.2s}
.form-control:focus{border-color:rgba(0,120,215,0.5);box-shadow:0 0 0 3px rgba(0,120,215,0.08)}
.form-control::placeholder{color:var(--t3)}
select.form-control option{background:#070d21}
textarea.form-control{resize:vertical;min-height:100px}
.form-error{font-size:0.73rem;color:#f87171;display:none;padding:7px 11px;background:rgba(239,68,68,0.07);border-radius:6px;border:1px solid rgba(239,68,68,0.18);margin-top:7px}
.form-error.show{display:block}
.form-hint{font-size:0.71rem;color:var(--t3);margin-top:5px}

/* TOGGLE */
.toggle{position:relative;width:38px;height:21px;flex-shrink:0}
.toggle input{opacity:0;width:0;height:0}
.toggle-slider{position:absolute;inset:0;background:rgba(255,255,255,0.08);border-radius:11px;cursor:pointer;transition:0.22s}
.toggle-slider::before{content:'';position:absolute;left:3px;top:3px;width:15px;height:15px;border-radius:50%;background:#fff;transition:0.22s}
.toggle input:checked+.toggle-slider{background:var(--blue)}
.toggle input:checked+.toggle-slider::before{transform:translateX(17px)}

/* MODAL */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.82);backdrop-filter:blur(10px);z-index:3000;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity 0.22s;padding:16px}
.modal-overlay.open{opacity:1;pointer-events:all}
.modal{background:rgba(7,13,33,0.99);border:1px solid rgba(0,120,215,0.22);border-top:3px solid var(--blue);border-radius:var(--r);padding:36px;width:100%;max-width:500px;transform:translateY(16px) scale(0.97);transition:all 0.25s;position:relative;max-height:90vh;overflow-y:auto}
.modal-overlay.open .modal{transform:translateY(0) scale(1)}
.modal-lg{max-width:700px}
.modal-close{position:absolute;top:13px;right:14px;background:none;border:none;color:var(--t3);font-size:1rem;cursor:pointer;width:28px;height:28px;border-radius:6px;display:flex;align-items:center;justify-content:center;transition:all 0.18s}
.modal-close:hover{background:var(--glass);color:#fff}
.modal-logo{text-align:center;margin-bottom:14px}
.modal-logo img{width:58px;height:58px;object-fit:contain;filter:drop-shadow(0 0 12px rgba(0,120,215,0.45))}
.modal h2{font-family:var(--serif);font-size:1.3rem;font-weight:700;text-align:center;color:#fff;margin-bottom:4px}
.modal-sub{text-align:center;font-size:0.79rem;color:var(--t2);margin-bottom:24px;line-height:1.6}
.or-line{display:flex;align-items:center;gap:10px;color:var(--t3);font-size:0.71rem;margin:14px 0}
.or-line::before,.or-line::after{content:'';flex:1;height:1px;background:var(--border)}
.modal-link{text-align:center;font-size:0.75rem;color:var(--t2);margin-top:14px}
.modal-link a{color:var(--blue2);font-weight:700;cursor:pointer;text-decoration:none}
.modal-link a:hover{text-decoration:underline}

/* TOAST */
.toast{position:fixed;bottom:22px;right:22px;z-index:5000;background:var(--bg2);border:1px solid rgba(0,120,215,0.28);border-top:2px solid var(--blue);border-radius:10px;padding:12px 16px;display:flex;align-items:center;gap:10px;font-size:0.81rem;color:var(--t1);transform:translateX(120%);transition:transform 0.3s;max-width:300px;box-shadow:0 8px 32px rgba(0,0,0,0.4)}
.toast.show{transform:translateX(0)}
.toast.success{border-top-color:var(--green)}
.toast.error{border-top-color:var(--rose)}
.toast.warning{border-top-color:var(--amber)}
.toast-icon{font-size:0.9rem}
.toast.success .toast-icon{color:var(--green)}
.toast.error .toast-icon{color:var(--rose)}
.toast.warning .toast-icon{color:var(--amber)}

/* SPINNER */
.spinner{display:inline-block;width:13px;height:13px;border:2px solid rgba(255,255,255,0.2);border-top-color:#fff;border-radius:50%;animation:spin 0.7s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

/* REVEAL */
.reveal{opacity:0;transform:translateY(22px);transition:opacity 0.55s,transform 0.55s}
.reveal.in{opacity:1;transform:none}

/* TABS */
.tabs{display:flex;border-bottom:1px solid var(--border);gap:2px;margin-bottom:24px}
.tab{padding:10px 16px;font-size:0.82rem;font-weight:700;color:var(--t2);cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;transition:all 0.18s}
.tab.active{color:var(--blue2);border-bottom-color:var(--blue)}
.tab:hover:not(.active){color:var(--t1)}
.tab-panel{display:none}
.tab-panel.active{display:block}

/* PAPER CARD */
.paper-card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);padding:24px;margin-bottom:14px;transition:all 0.22s;position:relative;overflow:hidden}
.paper-card:hover{border-color:rgba(0,120,215,0.2);box-shadow:0 8px 32px rgba(0,48,135,0.15)}
.paper-card-title{font-family:var(--serif);font-size:1rem;font-weight:700;color:#fff;margin-bottom:8px;line-height:1.4}
.paper-card-title a{color:inherit;text-decoration:none}
.paper-card-title a:hover{color:var(--blue2)}
.paper-card-meta{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:10px;font-size:0.77rem;color:var(--t3)}
.paper-card-meta span{display:flex;align-items:center;gap:4px}
.paper-card-abstract{font-size:0.82rem;color:var(--t2);line-height:1.68;margin-bottom:14px;font-weight:300;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.paper-card-footer{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.paper-card-actions{display:flex;gap:8px;align-items:center}
.paper-card-stats{display:flex;gap:14px;font-size:0.75rem;color:var(--t3)}
.paper-card-stats span{display:flex;align-items:center;gap:4px;cursor:pointer;transition:color 0.18s}
.paper-card-stats span:hover{color:var(--t1)}

/* REVIEW BOX */
.review-box{background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);overflow:hidden;margin-bottom:20px}
.review-box-header{display:flex;align-items:center;justify-content:space-between;padding:14px 20px;border-bottom:1px solid var(--border)}
.review-box-header h3{font-family:var(--serif);font-size:0.95rem;font-weight:700;color:#fff}
.review-actions{display:flex;gap:8px}
.review-paper-row{padding:18px 20px;border-bottom:1px solid rgba(255,255,255,0.03);transition:background 0.14s}
.review-paper-row:hover{background:rgba(0,120,215,0.03)}
.review-paper-row:last-child{border-bottom:none}
.review-paper-title{font-family:var(--serif);font-size:0.9rem;font-weight:700;color:#fff;margin-bottom:5px;line-height:1.35}
.review-paper-info{font-size:0.76rem;color:var(--t3);margin-bottom:10px;display:flex;gap:12px;flex-wrap:wrap}
.review-verdict{display:flex;gap:8px;align-items:center}
.verdict-btn{display:inline-flex;align-items:center;gap:6px;padding:7px 16px;border-radius:6px;font-size:0.8rem;font-weight:700;cursor:pointer;border:none;font-family:var(--sans);transition:all 0.2s}
.verdict-accept{background:rgba(34,197,94,0.15);border:1px solid rgba(34,197,94,0.3);color:#4ade80}
.verdict-accept:hover{background:rgba(34,197,94,0.25);transform:translateY(-1px)}
.verdict-reject{background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.25);color:#f87171}
.verdict-reject:hover{background:rgba(239,68,68,0.22);transform:translateY(-1px)}
.verdict-revise{background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.25);color:#fbbf24}
.verdict-revise:hover{background:rgba(245,158,11,0.22);transform:translateY(-1px)}
.verdict-view{background:var(--glass);border:1px solid var(--border);color:var(--t2)}
.verdict-view:hover{border-color:rgba(0,120,215,0.3);color:var(--blue2)}

/* STAT CARD */
.stat-card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);padding:22px;position:relative;overflow:hidden;transition:all 0.22s}
.stat-card::after{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--blue),var(--blue2));opacity:0.8}
.stat-card:hover{border-color:rgba(0,120,215,0.2);transform:translateY(-2px)}
.sc-icon{width:40px;height:40px;border-radius:9px;display:flex;align-items:center;justify-content:center;margin-bottom:13px;font-size:1rem;background:rgba(0,120,215,0.1);color:var(--blue2)}
.sc-val{font-family:var(--mono);font-size:1.8rem;font-weight:500;color:#fff;line-height:1}
.sc-label{font-size:0.75rem;color:var(--t2);margin-top:5px;font-weight:600}
.sc-note{font-size:0.69rem;color:var(--t3);margin-top:6px}

/* TABLE */
.tbl-wrap{background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);overflow:hidden;margin-bottom:20px}
.tbl-head{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--border)}
.tbl-head h3{font-family:var(--sans);font-size:0.88rem;font-weight:700;color:#fff}
.tbl-head-actions{display:flex;gap:7px;align-items:center}
.tbl-filter{background:var(--glass);border:1px solid var(--border);border-radius:6px;padding:5px 9px;color:var(--t1);font-size:0.75rem;font-family:var(--sans);outline:none;cursor:pointer}
.tbl-filter option{background:var(--bg2)}
table{width:100%;border-collapse:collapse}
thead th{padding:10px 14px;text-align:left;font-size:0.65rem;font-weight:700;letter-spacing:0.09em;text-transform:uppercase;color:var(--t3);background:rgba(255,255,255,0.015);border-bottom:1px solid var(--border)}
tbody tr{border-bottom:1px solid rgba(255,255,255,0.026);transition:background 0.14s}
tbody tr:hover{background:rgba(0,120,215,0.035)}
tbody tr:last-child{border-bottom:none}
td{padding:12px 14px;font-size:0.8rem;color:var(--t1);vertical-align:middle}
.user-cell{display:flex;align-items:center;gap:9px}
.avatar{width:30px;height:30px;border-radius:7px;background:linear-gradient(135deg,var(--blue),var(--navy));display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:700;color:#fff;flex-shrink:0}
.avatar-lg{width:44px;height:44px;border-radius:10px;font-size:1rem}
.cell-name{font-weight:700;color:#fff;font-size:0.81rem}
.cell-sub{font-size:0.69rem;color:var(--t3);font-family:var(--mono)}
.action-btns{display:flex;gap:5px;flex-wrap:wrap}

/* ADMIN SHELL */
#admin-shell{display:none;position:fixed;inset:0;z-index:2000;background:var(--bg0);overflow:hidden}
.admin-wrap{display:flex;height:100vh}
.admin-sidebar{width:248px;height:100%;background:var(--bg1);border-right:1px solid var(--border);display:flex;flex-direction:column;flex-shrink:0;position:relative}
.admin-sidebar::before{content:'';position:absolute;top:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,var(--navy),var(--blue))}
.admin-logo-area{padding:18px 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:9px}
.admin-logo-area img{width:36px;height:36px;object-fit:contain;filter:drop-shadow(0 0 8px rgba(0,120,215,0.5))}
.admin-logo-text{font-weight:800;font-size:0.93rem;color:#fff}
.admin-logo-sub{font-size:0.57rem;color:var(--blue3);letter-spacing:0.07em;text-transform:uppercase}
.admin-nav{flex:1;padding:14px 9px;overflow-y:auto}
.admin-group-label{font-size:0.59rem;font-weight:700;letter-spacing:0.11em;text-transform:uppercase;color:var(--t3);padding:7px 9px 4px;display:block}
.admin-btn{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:6px;font-size:0.81rem;font-weight:600;color:var(--t2);cursor:pointer;transition:all 0.18s;border:none;background:none;width:100%;text-align:left;font-family:var(--sans);margin-bottom:1px}
.admin-btn:hover{color:#fff;background:var(--glass2)}
.admin-btn.active{color:var(--blue2);background:rgba(0,120,215,0.1)}
.admin-btn i{width:15px;text-align:center;font-size:0.82rem}
.admin-btn .nbadge{margin-left:auto;background:var(--rose);color:#fff;border-radius:20px;padding:1px 6px;font-size:0.62rem;font-weight:700;animation:pulse 2s infinite}
.admin-btn .nbadge.amber{background:var(--amber);color:#000}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.7}}
.admin-footer-area{padding:12px 14px;border-top:1px solid var(--border)}
.admin-user-row{display:flex;align-items:center;gap:8px}
.admin-user-name{font-size:0.8rem;font-weight:700;color:#fff}
.admin-user-role{font-size:0.63rem;color:var(--t3);letter-spacing:0.04em}
.admin-main{flex:1;overflow-y:auto;display:flex;flex-direction:column}
.admin-topbar{padding:0 26px;height:58px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);background:var(--bg1);flex-shrink:0;position:sticky;top:0;z-index:10}
.admin-page-title{font-family:var(--serif);font-size:1.05rem;font-weight:700;color:#fff}
.admin-topbar-right{display:flex;align-items:center;gap:9px}
.admin-search-bar{display:flex;align-items:center;gap:6px;background:var(--glass);border:1px solid var(--border);border-radius:7px;padding:6px 12px}
.admin-search-bar input{background:none;border:none;outline:none;color:#fff;font-size:0.79rem;font-family:var(--sans);width:160px}
.admin-search-bar input::placeholder{color:var(--t3)}
.notif-btn{width:33px;height:33px;border-radius:7px;background:var(--glass);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--t2);cursor:pointer;font-size:0.8rem;position:relative;transition:all 0.18s}
.notif-btn:hover{border-color:rgba(0,120,215,0.3);color:#fff}
.notif-dot{position:absolute;top:4px;right:4px;width:6px;height:6px;border-radius:50%;background:var(--rose);border:2px solid var(--bg1)}
.admin-content{flex:1;padding:26px}
.admin-page{display:none}
.admin-page.active{display:block}

/* REVIEW DECISION PANEL */
.decision-panel{background:rgba(0,120,215,0.04);border:1px solid rgba(0,120,215,0.14);border-radius:10px;padding:18px;margin-top:14px}
.decision-panel h4{font-size:0.82rem;font-weight:700;color:#fff;margin-bottom:12px;display:flex;align-items:center;gap:7px}
.decision-radios{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px}
.decision-radio{display:flex;align-items:center;gap:7px;cursor:pointer;font-size:0.8rem;padding:8px 14px;border-radius:7px;border:1px solid var(--border);transition:all 0.2s;font-family:var(--sans);font-weight:600}
.decision-radio:has(input:checked){border-color:rgba(0,120,215,0.4);background:rgba(0,120,215,0.08);color:#fff}
.decision-radio.accept:has(input:checked){border-color:rgba(34,197,94,0.4);background:rgba(34,197,94,0.08);color:#4ade80}
.decision-radio.reject:has(input:checked){border-color:rgba(239,68,68,0.4);background:rgba(239,68,68,0.08);color:#f87171}
.decision-radio.revise:has(input:checked){border-color:rgba(245,158,11,0.4);background:rgba(245,158,11,0.08);color:#fbbf24}
.decision-radio input{accent-color:var(--blue)}

/* ALERT BOX */
.alert{padding:13px 16px;border-radius:8px;font-size:0.8rem;display:flex;align-items:flex-start;gap:10px;margin-bottom:16px}
.alert-info{background:rgba(0,120,215,0.07);border:1px solid rgba(0,120,215,0.18);color:var(--blue3)}
.alert-warning{background:rgba(245,158,11,0.07);border:1px solid rgba(245,158,11,0.18);color:#fbbf24}
.alert-success{background:rgba(34,197,94,0.07);border:1px solid rgba(34,197,94,0.18);color:#4ade80}
.alert-error{background:rgba(239,68,68,0.07);border:1px solid rgba(239,68,68,0.18);color:#f87171}
.alert i{margin-top:1px;flex-shrink:0}

/* FOOTER */
footer{position:relative;z-index:1;border-top:1px solid var(--border);padding:48px 40px 32px;max-width:1280px;margin:64px auto 0}
footer::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--navy),var(--blue),var(--blue2));opacity:0.5}
.footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr 1fr;gap:40px;margin-bottom:40px}
.footer-brand img{width:38px;height:38px;object-fit:contain;filter:drop-shadow(0 0 8px rgba(0,120,215,0.4));margin-bottom:10px}
.footer-brand-name{font-weight:800;font-size:0.98rem;color:#fff;margin-bottom:8px}
.footer-desc{font-size:0.76rem;color:var(--t3);line-height:1.78;font-weight:300;max-width:220px}
.footer-socials{display:flex;gap:6px;margin-top:14px}
.soc-btn{width:30px;height:30px;border-radius:6px;background:var(--glass);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--t3);cursor:pointer;transition:all 0.18s;font-size:0.76rem;text-decoration:none}
.soc-btn:hover{border-color:rgba(0,120,215,0.3);color:var(--blue2)}
.footer-col h4{font-size:0.78rem;font-weight:700;color:#fff;margin-bottom:13px;letter-spacing:0.02em}
.footer-col ul{list-style:none}
.footer-col ul li{margin-bottom:8px}
.footer-col ul a{font-size:0.75rem;color:var(--t3);text-decoration:none;transition:color 0.18s;font-weight:300}
.footer-col ul a:hover{color:var(--t1)}
.footer-bottom{display:flex;justify-content:space-between;align-items:center;padding-top:20px;border-top:1px solid var(--border);font-size:0.71rem;color:var(--t3)}

/* RESPONSIVE */
@media(max-width:1024px){
  .footer-grid{grid-template-columns:1fr 1fr;gap:20px}
}
@media(max-width:768px){
  nav{padding:0 16px}.nav-links,.nav-search{display:none}
  .wrap{padding:0 18px}
  footer{padding:32px 18px}
  .admin-sidebar{width:0;overflow:hidden}
}

.activity-item{display:flex;align-items:flex-start;gap:12px;padding:12px 8px;border-bottom:1px solid rgba(255,255,255,0.04)}
.activity-item:last-child{border-bottom:none}
.activity-icon{width:33px;height:33px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:0.8rem;flex-shrink:0}
.ai-blue{background:rgba(0,120,215,0.12);color:var(--blue2)}
.ai-green{background:rgba(34,197,94,0.1);color:#4ade80}
.ai-amber{background:rgba(245,158,11,0.1);color:#fbbf24}
.ai-rose{background:rgba(239,68,68,0.1);color:#f87171}
.activity-text{font-size:0.79rem;color:var(--t1);line-height:1.5}
.activity-time{font-size:0.67rem;color:var(--t3);margin-top:2px;font-family:var(--mono)}
</style>
</head>
<body>
<div class="bg-glow bg-glow1"></div>
<div class="bg-glow bg-glow2"></div>

<nav>
  <a class="nav-logo" href="index.html">
    <img class="logo-img" alt="MANI"/>
    <div><div class="nav-logo-name">MANI Research</div><div class="nav-logo-sub">Multidisciplinary Advanced Network for Innovation</div></div>
  </a>
  <ul class="nav-links"><li><a href="index.html" class="">Home</a></li><li><a href="research.html" class="">Research</a></li><li><a href="submit.html" class="">Submit Paper</a></li><li><a href="patents.html" class="active">Patents</a></li><li><a href="profile.html" class="">My Profile</a></li><li><a href="community.html" class="">Community</a></li></ul>
  <div class="nav-sep"></div>
  <div class="nav-search"><i class="fa-solid fa-magnifying-glass"></i><input type="text" placeholder="Search papers…"/></div>
  <span class="api-badge offline" id="apiBadge"><span class="dot"></span><span id="apiText">Demo Mode</span></span>
  <div id="navAuthArea" style="display:flex;gap:8px;align-items:center">
    <button class="btn btn-ghost btn-sm" onclick="openModal('loginModal')">Sign In</button>
    <button class="btn btn-primary btn-sm" onclick="openModal('registerModal')">Join Free</button>
  </div>
  <button class="btn btn-admin btn-sm" onclick="openAdmin()"><i class="fa-solid fa-gauge"></i> Admin</button>
</nav>

<!-- TOAST -->
<div class="toast" id="toast"><span class="toast-icon"><i class="fa-solid fa-circle-check"></i></span><span id="toast-msg"></span></div>

<!-- LOGIN -->
<div class="modal-overlay" id="loginModal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal('loginModal')"><i class="fa-solid fa-xmark"></i></button>
    <div class="modal-logo"><img class="logo-img" style="width:56px;height:56px;object-fit:contain" alt="MANI"/></div>
    <h2>Welcome Back</h2><p class="modal-sub">Sign in to your MANI research account</p>
    <button class="btn btn-ghost" style="width:100%;justify-content:center;margin-bottom:10px" onclick="showToast('Google OAuth requires backend config','warning')">
      <img src="https://www.svgrepo.com/show/475656/google-color.svg" width="16" height="16" alt="G"/> Continue with Google</button>
    <div class="or-line">or sign in with email</div>
    <div class="form-group"><label>Email</label><input class="form-control" type="email" id="loginEmail" placeholder="you@institution.edu"/></div>
    <div class="form-group"><label>Password</label><input class="form-control" type="password" id="loginPass" placeholder="Your password"/></div>
    <div class="form-error" id="loginErr"></div>
    <button class="btn btn-primary" style="width:100%;justify-content:center;padding:12px;margin-top:6px" onclick="doLogin()"><span id="loginSpin"></span>Sign In</button>
    <div class="modal-link"><a href="#" style="color:var(--t3);font-size:0.73rem">Forgot password?</a></div>
    <div class="modal-link">No account? <a onclick="switchModal('loginModal','registerModal')">Sign up free</a></div>
  </div>
</div>

<!-- REGISTER -->
<div class="modal-overlay" id="registerModal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal('registerModal')"><i class="fa-solid fa-xmark"></i></button>
    <div class="modal-logo"><img class="logo-img" style="width:56px;height:56px;object-fit:contain" alt="MANI"/></div>
    <h2>Join MANI</h2><p class="modal-sub">Create your free research account</p>
    <button class="btn btn-ghost" style="width:100%;justify-content:center;margin-bottom:10px" onclick="showToast('Google OAuth requires backend config','warning')">
      <img src="https://www.svgrepo.com/show/475656/google-color.svg" width="16" height="16" alt="G"/> Sign up with Google</button>
    <div class="or-line">or sign up with email</div>
    <div class="form-group"><label>Full Name</label><input class="form-control" type="text" id="regName" placeholder="Dr. / Prof. / Your Name"/></div>
    <div class="form-group"><label>Email</label><input class="form-control" type="email" id="regEmail" placeholder="you@institution.edu"/></div>
    <div class="form-group"><label>Password</label><input class="form-control" type="password" id="regPass" placeholder="Min 8 characters"/></div>
    <div class="form-group"><label>I am a…</label>
      <select class="form-control" id="regRole"><option value="">Select role</option><option value="student">Student</option><option value="researcher">Researcher</option><option value="professor">Professor</option><option value="inventor">Inventor</option><option value="startup">Startup</option><option value="institution">Institution</option></select></div>
    <div class="form-group"><label>Institution</label><input class="form-control" type="text" id="regInst" placeholder="IIT Delhi, AIIMS, Startup…"/></div>
    <div class="form-error" id="regErr"></div>
    <button class="btn btn-primary" style="width:100%;justify-content:center;padding:12px;margin-top:6px" onclick="doRegister()"><span id="regSpin"></span>Create Account</button>
    <div class="modal-link">Have an account? <a onclick="switchModal('registerModal','loginModal')">Sign in</a></div>
    <div class="modal-link" style="font-size:0.69rem;color:var(--t3);margin-top:8px">By joining you agree to our <a href="#" style="color:var(--blue2)">Terms</a> &amp; <a href="#" style="color:var(--blue2)">Privacy Policy</a></div>
  </div>
</div>

<!-- REJECT MODAL -->
<div class="modal-overlay" id="rejectModal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal('rejectModal')"><i class="fa-solid fa-xmark"></i></button>
    <h2 style="color:#f87171"><i class="fa-solid fa-xmark-circle"></i> Reject Paper</h2>
    <p class="modal-sub" id="rejectPaperTitle" style="color:var(--t1);font-style:italic;margin-bottom:16px"></p>
    <div class="alert alert-warning"><i class="fa-solid fa-triangle-exclamation"></i><span>The author will receive an email notification with your rejection reason. This action can be reconsidered by a senior admin.</span></div>
    <div class="form-group"><label>Rejection Reason (sent to author) *</label>
      <textarea class="form-control" id="rejectReason" rows="4" placeholder="Explain clearly why the paper does not meet publication standards. Be specific and constructive — e.g. methodology concerns, insufficient novelty, formatting issues…"></textarea>
    </div>
    <div class="form-group"><label>Category</label>
      <select class="form-control" id="rejectCategory">
        <option value="methodology">Insufficient methodology</option>
        <option value="novelty">Lack of novelty</option>
        <option value="plagiarism">Plagiarism / duplicate content</option>
        <option value="formatting">Does not meet formatting standards</option>
        <option value="scope">Out of scope</option>
        <option value="data">Insufficient data / evidence</option>
        <option value="other">Other</option>
      </select>
    </div>
    <div style="display:flex;gap:10px;margin-top:6px">
      <button class="btn btn-danger" style="flex:1;justify-content:center;padding:11px" onclick="submitRejection()"><i class="fa-solid fa-xmark"></i> Confirm Rejection</button>
      <button class="btn btn-ghost" style="flex:1;justify-content:center" onclick="closeModal('rejectModal')">Cancel</button>
    </div>
  </div>
</div>

<!-- REVISE MODAL -->
<div class="modal-overlay" id="reviseModal">
  <div class="modal">
    <button class="modal-close" onclick="closeModal('reviseModal')"><i class="fa-solid fa-xmark"></i></button>
    <h2 style="color:#fbbf24"><i class="fa-solid fa-rotate"></i> Request Revision</h2>
    <p class="modal-sub" id="revisePaperTitle" style="color:var(--t1);font-style:italic;margin-bottom:16px"></p>
    <div class="alert alert-info"><i class="fa-solid fa-circle-info"></i><span>The author will be asked to revise and resubmit. Paper moves to "Revision Requested" status.</span></div>
    <div class="form-group"><label>Revision Instructions (sent to author) *</label>
      <textarea class="form-control" id="reviseComment" rows="5" placeholder="List specific changes required. Be detailed — section-by-section if needed. Example: Section 3 needs more statistical validation; Abstract should clearly state the main contribution…"></textarea>
    </div>
    <div class="form-group"><label>Revision Deadline</label>
      <select class="form-control">
        <option>2 weeks</option><option>1 month</option><option>2 months</option><option>3 months</option>
      </select>
    </div>
    <div style="display:flex;gap:10px;margin-top:6px">
      <button class="btn btn-amber" style="flex:1;justify-content:center;padding:11px" onclick="submitRevision()"><i class="fa-solid fa-rotate"></i> Send Revision Request</button>
      <button class="btn btn-ghost" style="flex:1;justify-content:center" onclick="closeModal('reviseModal')">Cancel</button>
    </div>
  </div>
</div>

<!-- PAPER DETAIL MODAL -->
<div class="modal-overlay" id="paperDetailModal">
  <div class="modal modal-lg">
    <button class="modal-close" onclick="closeModal('paperDetailModal')"><i class="fa-solid fa-xmark"></i></button>
    <h2 id="detailTitle" style="font-size:1.1rem;margin-bottom:14px;text-align:left"></h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
      <div><div style="font-size:0.67rem;font-weight:700;color:var(--t3);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px">Author</div><div id="detailAuthor" style="font-size:0.84rem;color:var(--t1)"></div></div>
      <div><div style="font-size:0.67rem;font-weight:700;color:var(--t3);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px">Department</div><div id="detailDept"></div></div>
      <div><div style="font-size:0.67rem;font-weight:700;color:var(--t3);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px">Status</div><div id="detailStatus" style="font-size:0.84rem;color:var(--amber)"></div></div>
      <div><div style="font-size:0.67rem;font-weight:700;color:var(--t3);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:4px">Submitted</div><div id="detailSubmitted" style="font-size:0.8rem;color:var(--t2);font-family:var(--mono)"></div></div>
    </div>
    <div style="margin-bottom:14px"><div style="font-size:0.67rem;font-weight:700;color:var(--t3);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px">Abstract</div><div id="detailAbstract" style="font-size:0.82rem;color:var(--t2);line-height:1.72;background:var(--glass);padding:14px;border-radius:8px;border:1px solid var(--border)"></div></div>
    <div style="margin-bottom:20px"><div style="font-size:0.67rem;font-weight:700;color:var(--t3);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:6px">Keywords</div><div id="detailKeywords" style="font-size:0.8rem;color:var(--blue2);font-family:var(--mono)"></div></div>
    <div style="display:flex;gap:10px">
      <button class="btn btn-success" style="flex:1;justify-content:center" onclick="quickVerdict(_rejectId||'','accepted');closeModal('paperDetailModal')"><i class="fa-solid fa-check"></i> Accept Paper</button>
      <button class="btn btn-danger" style="flex:1;justify-content:center" onclick="closeModal('paperDetailModal');openRejectModal(_rejectId||'',document.getElementById('detailTitle').textContent)"><i class="fa-solid fa-xmark"></i> Reject</button>
      <button class="btn btn-amber" style="flex:1;justify-content:center" onclick="closeModal('paperDetailModal');openReviseModal(_rejectId||'',document.getElementById('detailTitle').textContent)"><i class="fa-solid fa-rotate"></i> Request Revision</button>
    </div>
  </div>
</div>

<!-- ADMIN SHELL -->
<div id="admin-shell">
  <div class="admin-wrap">
    <aside class="admin-sidebar">
      <div class="admin-logo-area">
        <img class="logo-img" style="width:36px;height:36px;object-fit:contain" alt="MANI"/>
        <div><div class="admin-logo-text">MANI Admin</div><div class="admin-logo-sub">Control Panel</div></div>
      </div>
      <nav class="admin-nav">
        <span class="admin-group-label">Overview</span>
        <button class="admin-btn active" onclick="showAdminPage('overview',this)"><i class="fa-solid fa-gauge-high"></i> Dashboard</button>
        <span class="admin-group-label">Content Review</span>
        <button class="admin-btn" onclick="showAdminPage('review',this)"><i class="fa-solid fa-file-circle-check"></i> Paper Review <span class="nbadge amber" id="pendingCount">…</span></button>
        <button class="admin-btn" onclick="showAdminPage('published',this)"><i class="fa-solid fa-file-lines"></i> Published Papers</button>
        <button class="admin-btn" onclick="showAdminPage('patents',this)"><i class="fa-solid fa-lightbulb"></i> Patents</button>
        <span class="admin-group-label">Community</span>
        <button class="admin-btn" onclick="showAdminPage('users',this)"><i class="fa-solid fa-users"></i> Users</button>
        <button class="admin-btn" onclick="showAdminPage('reports',this)"><i class="fa-solid fa-flag"></i> Reports <span class="nbadge" id="reportCount">0</span></button>
        <span class="admin-group-label">System</span>
        <button class="admin-btn" onclick="showAdminPage('analytics',this)"><i class="fa-solid fa-chart-bar"></i> Analytics</button>
        <button class="admin-btn" onclick="showAdminPage('settings',this)"><i class="fa-solid fa-sliders"></i> Settings</button>
      </nav>
      <div class="admin-footer-area">
        <div class="admin-user-row">
          <div class="avatar">A</div>
          <div><div class="admin-user-name">Admin</div><div class="admin-user-role">Super Admin</div></div>
        </div>
      </div>
    </aside>
    <div class="admin-main">
      <div class="admin-topbar">
        <div class="admin-page-title" id="adminPageTitle">Dashboard Overview</div>
        <div class="admin-topbar-right">
          <div class="admin-search-bar"><i class="fa-solid fa-magnifying-glass" style="color:var(--t3);font-size:11px"></i><input type="text" placeholder="Search…"/></div>
          <div class="notif-btn"><i class="fa-solid fa-bell"></i><span class="notif-dot"></span></div>
          <button class="btn btn-ghost btn-sm" onclick="closeAdmin()"><i class="fa-solid fa-xmark"></i> Exit Admin</button>
        </div>
      </div>
      <div class="admin-content">

        <!-- OVERVIEW -->
        <div class="admin-page active" id="pg-overview">
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:16px;margin-bottom:22px">
            <div class="stat-card"><div class="sc-icon"><i class="fa-solid fa-users"></i></div><div class="sc-val" id="sc-users">—</div><div class="sc-label">Registered Users</div><div class="sc-note">Connect API for live data</div></div>
            <div class="stat-card"><div class="sc-icon"><i class="fa-solid fa-file-lines"></i></div><div class="sc-val" id="sc-papers">—</div><div class="sc-label">Total Papers</div><div class="sc-note">Connect API for live data</div></div>
            <div class="stat-card"><div class="sc-icon"><i class="fa-solid fa-clock"></i></div><div class="sc-val" id="sc-pending" style="color:var(--amber)">—</div><div class="sc-label">Pending Review</div><div class="sc-note">Needs attention</div></div>
            <div class="stat-card"><div class="sc-icon"><i class="fa-solid fa-circle-check"></i></div><div class="sc-val" id="sc-published" style="color:var(--green)">—</div><div class="sc-label">Published</div><div class="sc-note">Live papers</div></div>
            <div class="stat-card"><div class="sc-icon"><i class="fa-solid fa-lightbulb"></i></div><div class="sc-val" id="sc-patents">—</div><div class="sc-label">Patents</div><div class="sc-note">Connect API for live data</div></div>
          </div>
          <div class="alert alert-info"><i class="fa-solid fa-plug"></i><div><strong>Demo Mode</strong> — Stats show <code style="font-family:var(--mono);color:var(--blue2)">—</code> until the backend Express server is running. Start with <code style="font-family:var(--mono);color:var(--blue2)">cd backend && npm run dev</code> then refresh.</div></div>
          <div class="tbl-wrap">
            <div class="tbl-head"><h3>Recent Activity</h3></div>
            <div style="padding:4px 8px">
              <div id="activityFeed" style="display:flex;flex-direction:column">
                <div style="padding:12px 8px;font-size:0.8rem;color:var(--t3);text-align:center">Activity log will populate once backend is connected and users are active</div>
              </div>
            </div>
          </div>
        </div>

        <!-- REVIEW QUEUE — THE MAIN FEATURE -->
        <div class="admin-page" id="pg-review">
          <div class="alert alert-info" style="margin-bottom:18px"><i class="fa-solid fa-circle-info"></i><div><strong>Paper Review Queue</strong> — Accept, Reject, or Request Revision for each submitted paper. Authors receive email notification for all decisions. All actions are logged.</div></div>
          <div class="tbl-wrap">
            <div class="tbl-head">
              <h3>Pending Submissions</h3>
              <div class="tbl-head-actions">
                <select class="tbl-filter" onchange="filterReviewTable(this.value)"><option value="">All Departments</option><option>AI/ML</option><option>Biotechnology</option><option>Physics</option><option>Medical</option><option>Computer Science</option><option>Space</option></select>
                <select class="tbl-filter"><option>All Status</option><option>Submitted</option><option>Screening</option><option>Under Review</option><option>Revision Requested</option></select>
                <button class="btn btn-ghost btn-sm" onclick="loadReviewQueue()"><i class="fa-solid fa-rotate"></i> Refresh</button>
                <button class="btn btn-primary btn-sm" onclick="bulkAcceptAll()"><i class="fa-solid fa-check-double"></i> Bulk Accept Selected</button>
              </div>
            </div>
            <div style="overflow-x:auto">
              <table>
                <thead><tr>
                  <th><input type="checkbox" id="selectAll" onchange="toggleSelectAll(this)"/> Title</th>
                  <th>Author</th><th>Department</th><th>Status</th><th>Submitted</th><th>Pages</th><th>Actions</th>
                </tr></thead>
                <tbody id="reviewTbody">
                  <tr><td colspan="7" style="text-align:center;padding:40px;color:var(--t3)">Loading review queue…</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <!-- Accepted papers quick view -->
          <div class="tbl-wrap">
            <div class="tbl-head"><h3>Recently Decided</h3></div>
            <table>
              <thead><tr><th>Title</th><th>Decision</th><th>Decided By</th><th>Date</th><th>Actions</th></tr></thead>
              <tbody id="decidedTbody">
                <tr><td colspan="5" style="text-align:center;padding:28px;color:var(--t3)">Decided papers appear here</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- PUBLISHED -->
        <div class="admin-page" id="pg-published">
          <div class="tbl-wrap">
            <div class="tbl-head"><h3>Published Research Papers</h3><div class="tbl-head-actions"><button class="btn btn-ghost btn-sm"><i class="fa-solid fa-download"></i> Export CSV</button></div></div>
            <table>
              <thead><tr><th>Title</th><th>Author</th><th>Dept</th><th>Views</th><th>Published</th><th>Actions</th></tr></thead>
              <tbody id="publishedTbody"><tr><td colspan="6" style="text-align:center;padding:32px;color:var(--t3)">Connect API to load published papers</td></tr></tbody>
            </table>
          </div>
        </div>

        <!-- PATENTS -->
        <div class="admin-page" id="pg-patents">
          <div class="tbl-wrap">
            <div class="tbl-head"><h3>Patent Applications</h3><div class="tbl-head-actions"><select class="tbl-filter"><option>All Status</option><option>Submitted</option><option>Verification</option><option>Published</option><option>Granted</option></select></div></div>
            <table>
              <thead><tr><th>Title</th><th>Inventor</th><th>Type</th><th>Status</th><th>Filed</th><th>Actions</th></tr></thead>
              <tbody><tr><td colspan="6" style="text-align:center;padding:32px;color:var(--t3)">No patent applications yet</td></tr></tbody>
            </table>
          </div>
        </div>

        <!-- USERS -->
        <div class="admin-page" id="pg-users">
          <div class="tbl-wrap">
            <div class="tbl-head"><h3>Registered Users</h3><div class="tbl-head-actions">
              <select class="tbl-filter"><option>All Roles</option><option>researcher</option><option>professor</option><option>student</option><option>inventor</option></select>
              <select class="tbl-filter"><option>All Status</option><option>Active</option><option>Banned</option></select>
              <button class="btn btn-ghost btn-sm" onclick="loadUsersTable()"><i class="fa-solid fa-rotate"></i></button>
            </div></div>
            <table>
              <thead><tr><th>User</th><th>Role</th><th>Institution</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
              <tbody id="usersTbody"><tr><td colspan="6" style="text-align:center;padding:32px;color:var(--t3)">Loading…</td></tr></tbody>
            </table>
          </div>
        </div>

        <!-- REPORTS -->
        <div class="admin-page" id="pg-reports">
          <div class="tbl-wrap">
            <div class="tbl-head"><h3>Content Reports</h3></div>
            <table>
              <thead><tr><th>Content</th><th>Reported By</th><th>Reason</th><th>Date</th><th>Actions</th></tr></thead>
              <tbody><tr><td colspan="5" style="text-align:center;padding:32px;color:var(--t3)">No reports yet</td></tr></tbody>
            </table>
          </div>
        </div>

        <!-- ANALYTICS -->
        <div class="admin-page" id="pg-analytics">
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:22px">
            <div class="stat-card"><div class="sc-icon"><i class="fa-solid fa-eye"></i></div><div class="sc-val" id="an-views">—</div><div class="sc-label">Total Views</div></div>
            <div class="stat-card"><div class="sc-icon"><i class="fa-solid fa-download"></i></div><div class="sc-val" id="an-downloads">—</div><div class="sc-label">Downloads</div></div>
            <div class="stat-card"><div class="sc-icon"><i class="fa-solid fa-heart"></i></div><div class="sc-val" id="an-likes">—</div><div class="sc-label">Likes</div></div>
            <div class="stat-card"><div class="sc-icon"><i class="fa-solid fa-share-nodes"></i></div><div class="sc-val">—</div><div class="sc-label">Shares</div></div>
          </div>
          <div class="tbl-wrap">
            <div class="tbl-head"><h3>Top Papers by Views</h3></div>
            <table><thead><tr><th>#</th><th>Paper</th><th>Views</th><th>Likes</th><th>Downloads</th></tr></thead>
            <tbody><tr><td colspan="5" style="text-align:center;padding:32px;color:var(--t3)">Analytics populate with real data once papers go live</td></tr></tbody></table>
          </div>
        </div>

        <!-- SETTINGS -->
        <div class="admin-page" id="pg-settings">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
            <div class="tbl-wrap">
              <div class="tbl-head"><h3>Platform Settings</h3></div>
              <div style="padding:18px;display:flex;flex-direction:column;gap:16px">
                <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--border)">
                  <div><div style="font-weight:700;color:#fff;font-size:0.84rem">Open Registration</div><div class="sc-note">Allow new users to register</div></div>
                  <label class="toggle"><input type="checkbox" checked/><span class="toggle-slider"></span></label>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--border)">
                  <div><div style="font-weight:700;color:#fff;font-size:0.84rem">Email Verification Required</div><div class="sc-note">Verify email on signup</div></div>
                  <label class="toggle"><input type="checkbox" checked/><span class="toggle-slider"></span></label>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--border)">
                  <div><div style="font-weight:700;color:#fff;font-size:0.84rem">Auto-publish Accepted Papers</div><div class="sc-note">Publish immediately upon acceptance</div></div>
                  <label class="toggle"><input type="checkbox"/><span class="toggle-slider"></span></label>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid var(--border)">
                  <div><div style="font-weight:700;color:#fff;font-size:0.84rem">Allow Comments</div><div class="sc-note">Enable discussion on papers</div></div>
                  <label class="toggle"><input type="checkbox" checked/><span class="toggle-slider"></span></label>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <div><div style="font-weight:700;color:#fff;font-size:0.84rem">Maintenance Mode</div><div class="sc-note">Take platform offline</div></div>
                  <label class="toggle"><input type="checkbox"/><span class="toggle-slider"></span></label>
                </div>
              </div>
            </div>
            <div class="tbl-wrap">
              <div class="tbl-head"><h3>Integration Status</h3></div>
              <div style="padding:18px;display:flex;flex-direction:column;gap:12px">
                <div style="padding:13px;background:var(--glass);border:1px solid var(--border);border-radius:8px">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px"><span style="font-weight:700;color:#fff;font-size:0.82rem">MongoDB Atlas</span><span class="badge badge-amber" id="dbStatus">Not Configured</span></div>
                  <div class="sc-note">Set MONGO_URI in backend/.env</div>
                </div>
                <div style="padding:13px;background:var(--glass);border:1px solid var(--border);border-radius:8px">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px"><span style="font-weight:700;color:#fff;font-size:0.82rem">Cloudinary CDN</span><span class="badge badge-amber">Not Configured</span></div>
                  <div class="sc-note">Set CLOUDINARY_* in backend/.env</div>
                </div>
                <div style="padding:13px;background:var(--glass);border:1px solid var(--border);border-radius:8px">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px"><span style="font-weight:700;color:#fff;font-size:0.82rem">Google OAuth 2.0</span><span class="badge badge-amber">Not Configured</span></div>
                  <div class="sc-note">Set GOOGLE_CLIENT_ID in backend/.env</div>
                </div>
                <div style="padding:13px;background:var(--glass);border:1px solid var(--border);border-radius:8px">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px"><span style="font-weight:700;color:#fff;font-size:0.82rem">Firebase Auth (OTP)</span><span class="badge badge-amber">Not Configured</span></div>
                  <div class="sc-note">Set FIREBASE_* in backend/.env</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</div>


<div style="position:relative;z-index:1" class="page-top">
<div class="wrap">
<div style="margin-bottom:28px;padding-bottom:24px;border-bottom:1px solid var(--border)">
  <div class="eyebrow"><i class="fa-solid fa-lightbulb"></i> Patent Portal</div>
  <h1 class="section-title" style="margin-bottom:6px">Patent Management</h1>
  <p style="font-size:0.85rem;color:var(--t2);font-weight:300">File, track, and manage intellectual property through the full lifecycle — from submission to grant.</p>
</div>
<div style="display:flex;gap:12px;margin-bottom:28px;flex-wrap:wrap">
  <button class="btn btn-primary" onclick="openModal('patentModal')"><i class="fa-solid fa-plus"></i> File New Patent</button>
  <button class="btn btn-ghost" onclick="openModal('loginModal')"><i class="fa-solid fa-search"></i> Search Patents</button>
</div>

<!-- LIFECYCLE STEPS -->
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0;margin-bottom:40px;background:var(--bg2);border:1px solid var(--border);border-radius:var(--r);overflow:hidden">
  <div class="lifecycle-step active-step">
    <div class="ls-num">1</div>
    <div class="ls-title">Submitted</div>
    <div class="ls-desc">Application received and assigned ID</div>
  </div>
  <div class="lifecycle-arrow"><i class="fa-solid fa-chevron-right"></i></div>
  <div class="lifecycle-step">
    <div class="ls-num">2</div>
    <div class="ls-title">Verification</div>
    <div class="ls-desc">Admin verifies documents and prior art</div>
  </div>
  <div class="lifecycle-arrow"><i class="fa-solid fa-chevron-right"></i></div>
  <div class="lifecycle-step">
    <div class="ls-num">3</div>
    <div class="ls-title">Published</div>
    <div class="ls-desc">Patent published — public notice period</div>
  </div>
  <div class="lifecycle-arrow"><i class="fa-solid fa-chevron-right"></i></div>
  <div class="lifecycle-step">
    <div class="ls-num">4</div>
    <div class="ls-title">Examination</div>
    <div class="ls-desc">Technical examination by patent officer</div>
  </div>
  <div class="lifecycle-arrow"><i class="fa-solid fa-chevron-right"></i></div>
  <div class="lifecycle-step">
    <div class="ls-num">5</div>
    <div class="ls-title">Granted</div>
    <div class="ls-desc">Patent granted with full legal protection</div>
  </div>
</div>

<!-- TABS -->
<div id="patentTabs" class="tabs">
  <div class="tab active" data-panel="pt-browse">Browse Patents</div>
  <div class="tab" data-panel="pt-mine">My Applications</div>
  <div class="tab" data-panel="pt-guide">Filing Guide</div>
</div>
<div class="tab-panel active" id="pt-browse">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px" id="patentGrid">
    <div style="text-align:center;padding:48px;color:var(--t3);grid-column:span 2"><span class="spinner"></span><br/><br/>Loading patents…</div>
  </div>
</div>
<div class="tab-panel" id="pt-mine">
  <div class="alert alert-info"><i class="fa-solid fa-circle-info"></i>Sign in to view your patent applications and their current status.</div>
  <button class="btn btn-primary" onclick="openModal('loginModal')">Sign In to View My Patents</button>
</div>
<div class="tab-panel" id="pt-guide">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
    <div class="card" style="padding:24px">
      <h3 style="font-family:var(--serif);font-size:1rem;color:#fff;margin-bottom:14px"><i class="fa-solid fa-list-check" style="color:var(--blue2);margin-right:8px"></i>What You Need</h3>
      <ul style="list-style:none;display:flex;flex-direction:column;gap:8px">
        <li style="display:flex;gap:10px;font-size:0.82rem;color:var(--t2)"><i class="fa-solid fa-check" style="color:var(--green);margin-top:2px;flex-shrink:0"></i>Complete invention description (title, field, background, claims)</li>
        <li style="display:flex;gap:10px;font-size:0.82rem;color:var(--t2)"><i class="fa-solid fa-check" style="color:var(--green);margin-top:2px;flex-shrink:0"></i>Inventor details and assignment documents</li>
        <li style="display:flex;gap:10px;font-size:0.82rem;color:var(--t2)"><i class="fa-solid fa-check" style="color:var(--green);margin-top:2px;flex-shrink:0"></i>Drawings/diagrams (if applicable)</li>
        <li style="display:flex;gap:10px;font-size:0.82rem;color:var(--t2)"><i class="fa-solid fa-check" style="color:var(--green);margin-top:2px;flex-shrink:0"></i>Prior art search results</li>
        <li style="display:flex;gap:10px;font-size:0.82rem;color:var(--t2)"><i class="fa-solid fa-check" style="color:var(--green);margin-top:2px;flex-shrink:0"></i>Claims — what protection you seek</li>
      </ul>
    </div>
    <div class="card" style="padding:24px">
      <h3 style="font-family:var(--serif);font-size:1rem;color:#fff;margin-bottom:14px"><i class="fa-solid fa-clock" style="color:var(--gold2);margin-right:8px"></i>Timeline &amp; Fees</h3>
      <div style="display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;justify-content:space-between;font-size:0.82rem;padding-bottom:8px;border-bottom:1px solid var(--border)"><span style="color:var(--t2)">Submission to Verification</span><span style="color:#fff;font-family:var(--mono)">2–4 weeks</span></div>
        <div style="display:flex;justify-content:space-between;font-size:0.82rem;padding-bottom:8px;border-bottom:1px solid var(--border)"><span style="color:var(--t2)">Verification to Publication</span><span style="color:#fff;font-family:var(--mono)">4–8 weeks</span></div>
        <div style="display:flex;justify-content:space-between;font-size:0.82rem;padding-bottom:8px;border-bottom:1px solid var(--border)"><span style="color:var(--t2)">Publication to Examination</span><span style="color:#fff;font-family:var(--mono)">3–6 months</span></div>
        <div style="display:flex;justify-content:space-between;font-size:0.82rem"><span style="color:var(--t2)">Total to Grant (estimate)</span><span style="color:var(--green);font-family:var(--mono)">6–18 months</span></div>
      </div>
    </div>
  </div>
</div>
</div>
</div>

<!-- FILE PATENT MODAL -->
<div class="modal-overlay" id="patentModal">
  <div class="modal modal-lg">
    <button class="modal-close" onclick="closeModal('patentModal')"><i class="fa-solid fa-xmark"></i></button>
    <h2><i class="fa-solid fa-lightbulb" style="color:var(--gold2)"></i> File New Patent Application</h2>
    <p class="modal-sub">Complete all fields. Incomplete applications will be returned for correction.</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
      <div class="form-group"><label>Invention Title *</label><input class="form-control" type="text" id="patTitle" placeholder="Full title of invention"/></div>
      <div class="form-group"><label>Patent Type *</label>
        <select class="form-control" id="patType"><option>Utility Patent</option><option>Design Patent</option><option>Plant Patent</option><option>Provisional Application</option></select>
      </div>
    </div>
    <div class="form-group"><label>Field of Invention *</label>
      <select class="form-control" id="patField"><option value="">Select field</option><option>AI / Machine Learning</option><option>Biotechnology</option><option>Medical Devices</option><option>Electronics</option><option>Software</option><option>Mechanical</option><option>Chemical</option><option>Agricultural</option><option>Environmental</option><option>Space Technology</option></select>
    </div>
    <div class="form-group"><label>Abstract of Invention *</label>
      <textarea class="form-control" id="patAbstract" rows="4" placeholder="Brief description of the invention, its purpose and technical field (150–300 words)…"></textarea>
    </div>
    <div class="form-group"><label>Claims * <span style="font-weight:300;color:var(--t3)">(what you seek to protect)</span></label>
      <textarea class="form-control" id="patClaims" rows="4" placeholder="Claim 1: A method/device/composition comprising…"></textarea>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
      <div class="form-group"><label>Lead Inventor Name *</label><input class="form-control" type="text" id="patInventor" placeholder="Full name"/></div>
      <div class="form-group"><label>Assignee / Applicant</label><input class="form-control" type="text" id="patAssignee" placeholder="Institution or company (if applicable)"/></div>
    </div>
    <div class="form-group"><label>Upload Drawings / Diagrams <span style="font-weight:300;color:var(--t3)">(optional)</span></label>
      <input class="form-control" type="file" accept=".pdf,.zip,.png,.jpg" style="cursor:pointer"/>
    </div>
    <div class="form-error" id="patErr"></div>
    <div style="display:flex;gap:10px;margin-top:8px">
      <button class="btn btn-primary" style="flex:1;justify-content:center;padding:12px" onclick="filePatent()"><i class="fa-solid fa-file-circle-plus"></i> File Patent Application</button>
      <button class="btn btn-ghost" onclick="closeModal('patentModal')" style="flex:1;justify-content:center">Cancel</button>
    </div>
  </div>
</div>
<style>
.lifecycle-step{display:flex;flex-direction:column;align-items:center;padding:20px 12px;text-align:center;flex:1}
.active-step{background:rgba(0,120,215,0.07)}
.lifecycle-arrow{display:flex;align-items:center;color:var(--t3);font-size:0.85rem}
.ls-num{width:32px;height:32px;border-radius:50%;border:2px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:0.8rem;font-weight:700;color:var(--t3);margin-bottom:8px}
.active-step .ls-num{border-color:var(--blue);color:var(--blue2);background:rgba(0,120,215,0.1)}
.ls-title{font-size:0.8rem;font-weight:700;color:#fff;margin-bottom:4px}
.ls-desc{font-size:0.69rem;color:var(--t3);line-height:1.5}
</style>


<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <img class="logo-img" alt="MANI"/>
      <div class="footer-brand-name">MANI Research Organisation</div>
      <p class="footer-desc">Multidisciplinary Advanced Network for Innovation. India's open research platform — built honestly, from zero.</p>
      <div class="footer-socials">
        <a class="soc-btn" href="#"><i class="fa-brands fa-twitter"></i></a>
        <a class="soc-btn" href="#"><i class="fa-brands fa-linkedin-in"></i></a>
        <a class="soc-btn" href="#"><i class="fa-brands fa-github"></i></a>
        <a class="soc-btn" href="#"><i class="fa-brands fa-instagram"></i></a>
      </div>
    </div>
    <div class="footer-col"><h4>Platform</h4><ul>
      <li><a href="research.html">Research Feed</a></li><li><a href="submit.html">Submit Paper</a></li>
      <li><a href="patents.html">Patent Portal</a></li><li><a href="community.html">Community</a></li>
    </ul></div>
    <div class="footer-col"><h4>Community</h4><ul>
      <li><a href="#">Researchers</a></li><li><a href="#">Professors</a></li>
      <li><a href="#">Students</a></li><li><a href="#">Institutions</a></li>
    </ul></div>
    <div class="footer-col"><h4>Resources</h4><ul>
      <li><a href="#">API Docs</a></li><li><a href="#">Submit Guide</a></li>
      <li><a href="#">Review Guidelines</a></li><li><a href="#">FAQ</a></li>
    </ul></div>
    <div class="footer-col"><h4>Legal</h4><ul>
      <li><a href="#">Privacy Policy</a></li><li><a href="#">Terms of Use</a></li>
      <li><a href="#">IP Policy</a></li><li><a href="#">Contact Us</a></li>
    </ul></div>
  </div>
  <div class="footer-bottom">
    <span>© 2025 MANI Research Organisation. All rights reserved.</span>
    <span>Made with ❤️ for Indian Researchers</span>
  </div>
</footer>
<script>
// ── LOGO ────────────────────────────────────
const LOGO='data:image/jpeg;base64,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AAUAAQAAAAAAAAAAAAAAAAAAAABQABAkgBQBgIAAAAAAAAAAAAwAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAkgAAAAAAAAAAAEAAAADCgACAAAAAKAAAAAAACAACgBIEAkAGQO4AGGNgAAAADuHeAAYAAAgAAqAAAAAAAAAAAAAAAAoAAgAAAAAAAAAAAAAAAAAAAACgACAAAAdAFAAEAAAAAUADAEkAACSAgAAoAAAAAAAAAAgAAAAAAEhUAkAQNgAAACAAAAAAAAAAAdwAAAAAgESwIAAAAAAyQwIAAAAAAAAAAAABQAAAAADAAAAAAAgAAoAAAAAAAAAAAACAAAAAAAAAAAAAKAAAAAHcAAAAAAdwAEkdAAJBAEkAAAAAAAAAAAAQAAVAABQABAAAAAAAAAABQABAAAAAAAAAABQABAABQABAAAAAFAAECSAFAAAAAAAAB3AAAAEAAFAAABJAAABAABQABAAAAAAJIJChBJAABBgAAEAAAAAAAAAAAAAAAACSBuAAYAlIBAAGgApsQSAIAAQAAAAAAAFAAAAAAAAAAEAAFAAAAAAAAAAEAAFAAAAAAAAAAEAAFAAEO4ABQAAAAAJIAAAACQAIHcSQAAAAAAGAEAAAAAAAAEAAFAAEAAAAAAAAAAAAAAABQABAABQAAAAEAAFAAAAAAAIIAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAACgACAACgACAAAAAAAAoAAAACAAAAAAAAAAAAAAAEBJAAEpkMAKAMBAAkKgABAAkKgEsgAAAAJIAAAIAAKAAIAAKdoAAIAAAAAAAAAIAEAARJAAAAIAAKAIAAAABJDAAAAAAAAAAEgQCSAAAAAAAANgAACAAAAAAAAAAAAAAwAAAQCgAAAAIAAAAAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAQIJAAAAAAAAYAAAAAAoAAgAAAAAAAAAAJIYAAAAANwAAAAEgCAAAAAUAAQAAUAQAAAAiSAADAAAAAAAAJ3AEAAAAAAJAEAMAAAAQAAAAIAIBUkAAASQAA7ggAACAACpIAAAAAAAADAAMAASQADAAAAAAAAAIAMBoASAAgAAAAAAAAAAAACgA3AAAAAAAAAAAAAAAACAACgAAAAAAAAACAACgAAAAAASBAAAAAAAAAAAAAAGAAJIJCIAAUAAABAAAAAAAAAIAAAASFQAAAACAAAIdwAAABQBACQCAAAAEggAAAAACAACgAAAAAAAgAAoCCQACAAAACSABJAAAAAAAAAAQ7gAFAAAJBHaAAAAAAO8DuJQAgMAwdwAAAAIAIBQD3ggAElEIAAAAEBsEAAACgACIYJAUAAQAAAAlgQAAAACgAAAAAAAAAAAAAAAAAAAAAAAAACAACgAAAEASAEAAAAAAAAAAAAAAAAAAAAAgCR3AdwBAAAAAAACAACgACAAAIBAKEgAQSgABAYCAACgAAAAACQBAAAdwDAAAAAAAAAAAAASQAAAAAAAAAAADYAAAGAADAAAAAAABJAAAAAAAAABAIAB3gAAAAAJAjuAAAAAAAAAABAAAAAAAYEkAMAAAAAAAAIAAKAAIAAAAAAACgJAEAkgAACAACgCQQQCSCgAAAAIAAKADAAAAAAAAAAAAAAAAAABAAEAAHeAAAAAAAAAAAAANAAAAAAAAAAAAEAAAAAUAAQJ2AChBJAAkACAAAAAAAAASQwADAAbBEgQAAAAAAAAAABJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAACgAAAJIAAAAAAAAAAAAAAAAAkgIASiGAAHcAAGwAABgAAAAJIAAAAGAAAAAABAAAAAAAAEggkKhgAAAAAAAAAAAAAAAAAAAAAACAACgAAAAAAAAAADsAQAAd4AAAAAA7gAgAAAABAAAAAAAAAAAAAAABgIAACSGAFCSABIIAABgIAAACSAoAAAAAAAAO8AAAAAACAACgAAAkgAAAAAAAAAAiQIAAAkgAAAAAAAAAASAIJIAAAAAAAHcO4AAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAhgkAAAEAAAAAAd4AUAAQAAAAAAAFAAEAAFAAAAAQAAUAAQAAUAAQAAAAkKgEkAAAAAAAAAAAAADAAAAAAAAAAAIAAKAAAAAgAAAAABgAAAAAAAAAEAAowAAAAAABABgAgAFAAABIAgABAABQBEgQCQBAYAAPtAYAAAB3AAAAEAAFEAAAYAAAAAAAAAAABAABQdxJAAAAAAAAAADuCAAIAAAAJIAEkEkAAB3gAAAAAAAAAAEAAFAABDBIBkAAQAAAAAAAAAAAAAAAAACCmxIAEAkgAAAAACAAAAAKAAAAAAACAACnYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAoAAgAAoAEAAAQAAAAAESQAoAAAACAACgAAAAAAAAAAAAAAAgAAoAAAAYAABAABQAAAAEECUAqAAAAAABAAAAAAAEkEgQAAAAAAAAAAAAAAAAAAgAAAAAAAKAAgAAqAAAAAAAAAAAAAAAAAQJABkAAAAAAAAAAAAAAAAAAAAoAAAAAAAAAAAACAACgAAABgAAAAAQAAAABQAAAAEAAAAAAAAAEAAAAAAAAAAAAAAAAAADAUAAAAAAAAAAQADCgAAAAAAAgAAAAAAEhUAAIAAAAAAAAAAKAAAAAAAAAAIAEhUAkgAAAgAAoAAAAAAAAAAABIEAACSB7wAAHcAAAQAAUAAAAAAAEAAFAAEAAAAAAAAAAAAAAAACSAAAAUAAQAAABAKAE9oRAJICgACAAAABBQAAAAAAAAd4AAAMAAwAAAAAAAAAAAAABAAAAAFAAEAAAAAAAAAAAAAAABQAAAAAAAQAAAAAAAFAAAAAAABAABQkgAAGAgAAAAAADuCgAABgAAAAAAAABAAAAAFAAAAAQAAAAAAAFEAAAACAACgACAHeGABICoAAAIAIAEoKgAAO4AAAAAAAQAAAAAAAAAAAAAAAFAAAAAAABAABQABAAAAAFAAAAAABAAAAgAAoAAAAAAAAAAgAAoAAgAAoAAAACAACgAAAAIAAAAAoAAAACAAQAAAAAAAAAAAAAAAAAAAAAAAAAABQABAAAAAAAHcFAAAAYAAAAAAgAAoAAgAAoAAAAAAAAAAAACAAAAAAAAAACgAAAAAAAgAAoAAgAAAAAABBR9gAAEkAAAAAAYAAAAAEAAAAAAAEAAFAAAAAAAAAAAAAAAAAAAAAAABAABQAAAAAAAAAAAAAAAAAAAAAAAAAABEgBUAAAAAgAAJAADqQAAAAAAABsAA2AAAAABsAAAAAAAAAAAAUAAQAAAAAAAAQ2ACmwACAAAAAANgAAACmwAAAAIAAAAAAACgACAAAAAKEgAQSABAACAAAAAAAAJRDAChLAAgABAAAAwAAAAAAAAAoAAgAAoSAECAAAACgAAAACUGAEQACD/9k=';
document.querySelectorAll('img.logo-img').forEach(e=>e.src=LOGO);

// ── API ──────────────────────────────────────
const API='http://localhost:5000/api';
let currentUser=null;

async function apiGet(path){
  try{const r=await fetch(API+path,{credentials:'include'});return await r.json()}
  catch(e){return null}
}
async function apiPost(path,body){
  try{const r=await fetch(API+path,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(body)});return{ok:r.ok,data:await r.json()}}
  catch(e){return{ok:false,data:{message:'Network error — is the backend running?'}}}
}
async function apiPatch(path,body){
  try{const r=await fetch(API+path,{method:'PATCH',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(body)});return{ok:r.ok,data:await r.json()}}
  catch(e){return{ok:false,data:{message:'Network error'}}}
}
async function apiDel(path){
  try{const r=await fetch(API+path,{method:'DELETE',credentials:'include'});return{ok:r.ok,data:await r.json()}}
  catch(e){return{ok:false,data:{message:'Network error'}}}
}

// ── STATUS CHECK ─────────────────────────────
async function checkStatus(){
  const b=document.getElementById('apiBadge');
  const t=document.getElementById('apiText');
  try{
    const d=await apiGet('/auth/me');
    if(d&&d._id){
      currentUser=d;
      if(b){b.className='api-badge online';t.textContent='Online'}
      updateNavUser();
    } else {
      if(b){b.className='api-badge offline';t.textContent='Demo Mode'}
    }
  }catch(e){if(b){b.className='api-badge offline';t.textContent='Demo Mode'}}
}
checkStatus();

function updateNavUser(){
  const area=document.getElementById('navAuthArea');
  if(!area||!currentUser)return;
  area.innerHTML=`
    <span style="font-size:0.8rem;color:var(--t2)">Hi, <strong style="color:#fff">${currentUser.fullName?.split(' ')[0]}</strong></span>
    <button class="btn btn-ghost btn-sm" onclick="doLogout()"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>`;
}
async function doLogout(){
  await apiPost('/auth/logout',{});
  currentUser=null;
  location.reload();
}

// ── TOAST ────────────────────────────────────
let _tt;
function showToast(msg,type='success'){
  const t=document.getElementById('toast');
  const ic=t.querySelector('.toast-icon i');
  t.className='toast '+type;
  document.getElementById('toast-msg').textContent=msg;
  const icons={success:'fa-circle-check',error:'fa-circle-exclamation',warning:'fa-triangle-exclamation'};
  ic.className='fa-solid '+(icons[type]||'fa-circle-check');
  t.classList.add('show');
  clearTimeout(_tt);_tt=setTimeout(()=>t.classList.remove('show'),3800);
}

// ── MODALS ───────────────────────────────────
function openModal(id){document.getElementById(id).classList.add('open')}
function closeModal(id){document.getElementById(id).classList.remove('open')}
function switchModal(a,b){closeModal(a);openModal(b)}
document.querySelectorAll('.modal-overlay').forEach(el=>
  el.addEventListener('click',e=>{if(e.target===el)el.classList.remove('open')}));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')document.querySelectorAll('.modal-overlay.open').forEach(m=>m.classList.remove('open'))});

// ── AUTH ─────────────────────────────────────
function showErr(id,msg){const el=document.getElementById(id);if(!el)return;el.textContent=msg;el.classList.add('show')}
function hideErr(id){const el=document.getElementById(id);if(el)el.classList.remove('show')}

async function doLogin(){
  hideErr('loginErr');
  const email=document.getElementById('loginEmail')?.value.trim();
  const pass=document.getElementById('loginPass')?.value;
  if(!email||!pass){showErr('loginErr','Please fill all fields.');return}
  setSpin('loginSpin',true);
  const{ok,data}=await apiPost('/auth/login',{email,password:pass});
  setSpin('loginSpin',false);
  if(ok){currentUser=data.user;closeModal('loginModal');showToast('Welcome back, '+data.user?.fullName+'!');updateNavUser()}
  else showErr('loginErr',data.message||'Login failed');
}

async function doRegister(){
  hideErr('regErr');
  const fullName=document.getElementById('regName')?.value.trim();
  const email=document.getElementById('regEmail')?.value.trim();
  const password=document.getElementById('regPass')?.value;
  const role=document.getElementById('regRole')?.value;
  const institution=document.getElementById('regInst')?.value.trim();
  if(!fullName||!email||!password||!role){showErr('regErr','Please fill all required fields.');return}
  if(password.length<8){showErr('regErr','Password must be at least 8 characters.');return}
  setSpin('regSpin',true);
  const{ok,data}=await apiPost('/auth/register',{fullName,email,password,role,institution});
  setSpin('regSpin',false);
  if(ok){currentUser=data.user;closeModal('registerModal');showToast('Welcome to MANI, '+fullName+'!');updateNavUser()}
  else showErr('regErr',data.message||'Registration failed');
}

function setSpin(id,on){
  const el=document.getElementById(id);
  if(el)el.innerHTML=on?'<span class="spinner"></span> ':'';
}

// ── TABS ─────────────────────────────────────
function initTabs(groupId){
  const container=document.getElementById(groupId);
  if(!container)return;
  container.querySelectorAll('.tab').forEach(tab=>{
    tab.addEventListener('click',()=>{
      container.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
      const panels=container.querySelectorAll('.tab-panel');
      panels.forEach(p=>p.classList.remove('active'));
      tab.classList.add('active');
      const target=container.querySelector('#'+tab.dataset.panel);
      if(target)target.classList.add('active');
    });
  });
}

// ── SCROLL REVEAL ────────────────────────────
const ro=new IntersectionObserver(en=>{en.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:0.07});
document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));

// ── NAV ACTIVE ───────────────────────────────
document.querySelectorAll('.nav-links a[href]').forEach(a=>{
  if(a.href===location.href||a.href===location.pathname)a.classList.add('active');
  a.addEventListener('click',()=>{
    document.querySelectorAll('.nav-links a').forEach(x=>x.classList.remove('active'));
    a.classList.add('active');
  });
});

// ── ADMIN SHELL ──────────────────────────────
function openAdmin(){
  document.getElementById('admin-shell').style.display='flex';
  document.body.style.overflow='hidden';
  loadAdminStats();
}
function closeAdmin(){
  document.getElementById('admin-shell').style.display='none';
  document.body.style.overflow='';
}
const pageTitles={overview:'Dashboard Overview',review:'Paper Review Queue',published:'Published Papers',patents:'Patent Management',users:'User Management',reports:'Content Reports',analytics:'Analytics',settings:'System Settings'};
function showAdminPage(page,btn){
  document.querySelectorAll('.admin-page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.admin-btn').forEach(b=>b.classList.remove('active'));
  const pg=document.getElementById('pg-'+page);
  if(pg)pg.classList.add('active');
  if(btn)btn.classList.add('active');
  document.getElementById('adminPageTitle').textContent=pageTitles[page]||page;
  if(page==='review')loadReviewQueue();
  if(page==='users')loadUsersTable();
  if(page==='analytics')loadAnalytics();
}

async function loadAdminStats(){
  const d=await apiGet('/admin/dashboard');
  if(!d||!d.stats)return;
  const{users,research,patents}=d.stats;
  setEl('sc-users',users?.total??'—');
  setEl('sc-papers',research?.total??'—');
  setEl('sc-patents',patents?.total??'—');
  setEl('sc-pending',research?.pending??'—');
  setEl('sc-published',research?.published??'—');
  if(d.recentActivity)renderActivity(d.recentActivity);
}

function setEl(id,val){const el=document.getElementById(id);if(el)el.textContent=val}

function renderActivity(items){
  const feed=document.getElementById('activityFeed');
  if(!feed||!items.length)return;
  feed.innerHTML=items.map(a=>`
    <div class="activity-item">
      <div class="activity-icon ai-${a.type||'blue'}"><i class="fa-solid fa-${a.icon||'circle-dot'}"></i></div>
      <div><div class="activity-text">${a.message}</div><div class="activity-time">${a.time}</div></div>
    </div>`).join('');
}

// REVIEW QUEUE
let reviewPapers=[];
async function loadReviewQueue(){
  const tbody=document.getElementById('reviewTbody');
  if(!tbody)return;
  tbody.innerHTML='<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--t3)"><span class="spinner"></span> Loading…</td></tr>';
  const d=await apiGet('/admin/research/pending');
  if(!d||!d.papers){
    tbody.innerHTML='<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--t3)">No pending submissions — connect backend to see real data</td></tr>';
    return;
  }
  reviewPapers=d.papers;
  if(!reviewPapers.length){
    tbody.innerHTML='<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--t3)">No pending papers — queue is clear ✓</td></tr>';
    return;
  }
  tbody.innerHTML=reviewPapers.map(p=>renderReviewRow(p)).join('');
}

function renderReviewRow(p){
  const statusMap={submitted:'<span class="badge badge-gray">Submitted</span>',screening:'<span class="badge badge-amber">Screening</span>',under_review:'<span class="badge badge-blue">Under Review</span>',revision_requested:'<span class="badge badge-violet">Revision Requested</span>'};
  return `<tr id="row-${p._id}">
    <td><div style="font-weight:700;color:#fff;font-size:0.82rem;max-width:280px;line-height:1.35">${p.title}</div><div style="font-size:0.69rem;color:var(--t3);margin-top:3px;font-family:var(--mono)">${p._id}</div></td>
    <td><div class="user-cell"><div class="avatar">${p.author?.fullName?.[0]||'?'}</div><div><div class="cell-name">${p.author?.fullName||'Unknown'}</div><div class="cell-sub">${p.author?.institution||''}</div></div></div></td>
    <td><span class="badge badge-blue">${p.department||'—'}</span></td>
    <td>${statusMap[p.status]||'<span class="badge badge-gray">'+p.status+'</span>'}</td>
    <td style="color:var(--t3);font-family:var(--mono);font-size:0.71rem">${p.createdAt?new Date(p.createdAt).toLocaleDateString():'—'}</td>
    <td><span style="font-size:0.79rem;color:var(--t2)">${p.pages||'—'} pp</span></td>
    <td>
      <div class="action-btns">
        <button class="verdict-btn verdict-accept" onclick="quickVerdict('${p._id}','accepted')"><i class="fa-solid fa-check"></i> Accept</button>
        <button class="verdict-btn verdict-reject" onclick="openRejectModal('${p._id}','${p.title?.replace(/'/g,"\'")||''}')"><i class="fa-solid fa-xmark"></i> Reject</button>
        <button class="verdict-btn verdict-revise" onclick="openReviseModal('${p._id}','${p.title?.replace(/'/g,"\'")||''}')"><i class="fa-solid fa-rotate"></i> Revise</button>
        <button class="verdict-btn verdict-view" onclick="openPaperDetail('${p._id}')"><i class="fa-solid fa-eye"></i></button>
      </div>
    </td>
  </tr>`;
}

async function quickVerdict(id,decision){
  const{ok,data}=await apiPatch('/admin/research/'+id+'/review',{decision,comment:'Approved by admin'});
  if(ok){
    const row=document.getElementById('row-'+id);
    if(row){
      row.querySelector('td:nth-child(4)').innerHTML='<span class="badge badge-green">Accepted ✓</span>';
      row.querySelector('.action-btns').innerHTML='<span style="font-size:0.76rem;color:var(--green)"><i class="fa-solid fa-check-circle"></i> Published</span>';
    }
    showToast('Paper accepted and queued for publication','success');
    loadAdminStats();
  } else showToast(data.message||'Action failed','error');
}

let _rejectId='',_reviseId='';
function openRejectModal(id,title){
  _rejectId=id;
  setEl('rejectPaperTitle',title);
  document.getElementById('rejectReason').value='';
  openModal('rejectModal');
}
function openReviseModal(id,title){
  _reviseId=id;
  setEl('revisePaperTitle',title);
  document.getElementById('reviseComment').value='';
  openModal('reviseModal');
}
async function submitRejection(){
  const reason=document.getElementById('rejectReason').value.trim();
  if(!reason){showToast('Please provide a rejection reason','warning');return}
  const{ok,data}=await apiPatch('/admin/research/'+_rejectId+'/review',{decision:'rejected',comment:reason});
  if(ok){
    closeModal('rejectModal');
    const row=document.getElementById('row-'+_rejectId);
    if(row){
      row.querySelector('td:nth-child(4)').innerHTML='<span class="badge badge-rose">Rejected</span>';
      row.querySelector('.action-btns').innerHTML='<span style="font-size:0.76rem;color:var(--rose)"><i class="fa-solid fa-xmark-circle"></i> Rejected</span>';
    }
    showToast('Paper rejected with feedback sent to author','error');
    loadAdminStats();
  } else showToast(data.message||'Action failed','error');
}
async function submitRevision(){
  const comment=document.getElementById('reviseComment').value.trim();
  if(!comment){showToast('Please provide revision instructions','warning');return}
  const{ok,data}=await apiPatch('/admin/research/'+_reviseId+'/review',{decision:'revision_requested',comment});
  if(ok){
    closeModal('reviseModal');
    const row=document.getElementById('row-'+_reviseId);
    if(row)row.querySelector('td:nth-child(4)').innerHTML='<span class="badge badge-violet">Revision Requested</span>';
    showToast('Revision request sent to author','warning');
  } else showToast(data.message||'Action failed','error');
}

async function openPaperDetail(id){
  const paper=reviewPapers.find(p=>p._id===id);
  if(!paper)return;
  setEl('detailTitle',paper.title);
  setEl('detailAuthor',(paper.author?.fullName||'Unknown')+' — '+(paper.author?.institution||''));
  setEl('detailDept',paper.department||'—');
  setEl('detailStatus',paper.status||'—');
  setEl('detailAbstract',paper.abstract||'No abstract provided.');
  setEl('detailKeywords',paper.keywords?.join(', ')||'—');
  setEl('detailSubmitted',paper.createdAt?new Date(paper.createdAt).toLocaleString():'—');
  openModal('paperDetailModal');
}

async function loadUsersTable(){
  const tbody=document.getElementById('usersTbody');
  if(!tbody)return;
  tbody.innerHTML='<tr><td colspan="6" style="text-align:center;padding:28px;color:var(--t3)"><span class="spinner"></span></td></tr>';
  const d=await apiGet('/admin/users');
  if(!d||!d.users){tbody.innerHTML='<tr><td colspan="6" style="text-align:center;padding:28px;color:var(--t3)">Connect backend to view users</td></tr>';return}
  if(!d.users.length){tbody.innerHTML='<tr><td colspan="6" style="text-align:center;padding:28px;color:var(--t3)">No users registered yet</td></tr>';return}
  tbody.innerHTML=d.users.map(u=>`<tr>
    <td><div class="user-cell"><div class="avatar">${u.fullName?.[0]||'?'}</div><div><div class="cell-name">${u.fullName}</div><div class="cell-sub">${u.email}</div></div></div></td>
    <td><span class="badge badge-blue">${u.role}</span></td>
    <td style="color:var(--t2);font-size:0.79rem">${u.institution||'—'}</td>
    <td><span class="badge ${u.isBanned?'badge-rose':'badge-green'}">${u.isBanned?'Banned':'Active'}</span></td>
    <td style="color:var(--t3);font-family:var(--mono);font-size:0.71rem">${u.createdAt?new Date(u.createdAt).toLocaleDateString():'—'}</td>
    <td><div class="action-btns">
      <button class="btn btn-xs btn-ghost">View</button>
      <button class="btn btn-xs ${u.isBanned?'btn-success':'btn-danger'}" onclick="toggleBan('${u._id}',${u.isBanned})">${u.isBanned?'Unban':'Ban'}</button>
    </div></td>
  </tr>`).join('');
}

async function toggleBan(id,isBanned){
  const{ok}=await apiPatch('/admin/users/'+id+'/ban',{banned:!isBanned});
  if(ok){showToast(isBanned?'User unbanned':'User banned','success');loadUsersTable()}
  else showToast('Action failed','error');
}

async function loadAnalytics(){
  const d=await apiGet('/admin/analytics');
  if(!d)return;
  setEl('an-views',d.totalViews??'—');
  setEl('an-downloads',d.totalDownloads??'—');
  setEl('an-likes',d.totalLikes??'—');
}

initTabs('patentTabs');
async function loadPatents(){
  const grid=document.getElementById('patentGrid');
  const d=await apiGet('/patents?status=published&limit=10');
  if(!d||!d.patents||!d.patents.length){
    grid.innerHTML='<div style="grid-column:span 2;text-align:center;padding:48px;color:var(--t3)"><i class="fa-solid fa-lightbulb" style="font-size:2rem;margin-bottom:14px;display:block;opacity:0.3"></i>No published patents yet — be the first to file!</div>';return;
  }
  grid.innerHTML=d.patents.map(p=>`
    <div class="card" style="padding:20px">
      <div style="display:flex;justify-content:space-between;margin-bottom:10px">
        <span class="badge badge-gold">${p.type||'Utility'}</span>
        <span class="badge badge-green">${p.status||'Published'}</span>
      </div>
      <h3 style="font-family:var(--serif);font-size:0.92rem;color:#fff;margin-bottom:7px;line-height:1.35">${p.title}</h3>
      <p style="font-size:0.78rem;color:var(--t3);margin-bottom:10px;font-family:var(--mono)">#${p._id?.slice(-8)||'MANI-0001'}</p>
      <p style="font-size:0.79rem;color:var(--t2);line-height:1.65;margin-bottom:12px;font-weight:300">${p.abstract?.substring(0,160)||'No abstract'}…</p>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:0.72rem;color:var(--t3)">Filed: ${p.createdAt?new Date(p.createdAt).toLocaleDateString():'—'}</span>
        <button class="btn btn-ghost btn-xs">View Details</button>
      </div>
    </div>`).join('');
}
loadPatents();

async function filePatent(){
  if(!currentUser){closeModal('patentModal');openModal('loginModal');showToast('Sign in to file a patent','warning');return}
  const title=document.getElementById('patTitle').value.trim();
  const field=document.getElementById('patField').value;
  const abstract=document.getElementById('patAbstract').value.trim();
  const claims=document.getElementById('patClaims').value.trim();
  if(!title||!field||!abstract||!claims){document.getElementById('patErr').textContent='Please fill all required fields';document.getElementById('patErr').classList.add('show');return}
  const{ok,data}=await apiPost('/patents',{title,field,abstract,claims,type:document.getElementById('patType').value,inventor:document.getElementById('patInventor').value,assignee:document.getElementById('patAssignee').value});
  if(ok){closeModal('patentModal');showToast('Patent application filed! Application ID: '+data.patent?._id?.slice(-8),'success');}
  else{document.getElementById('patErr').textContent=data.message||'Filing failed';document.getElementById('patErr').classList.add('show');}
}

function toggleSelectAll(cb){
  document.querySelectorAll('#reviewTbody input[type=checkbox]').forEach(c=>c.checked=cb.checked);
}
function bulkAcceptAll(){
  const checked=document.querySelectorAll('#reviewTbody input[type=checkbox]:checked');
  if(!checked.length){showToast('Select papers first','warning');return}
  checked.forEach(cb=>{
    const row=cb.closest('tr');
    const id=row?.id?.replace('row-','');
    if(id)quickVerdict(id,'accepted');
  });
}
function filterReviewTable(dept){
  document.querySelectorAll('#reviewTbody tr').forEach(row=>{
    if(!dept){row.style.display='';return}
    const d=row.querySelector('td:nth-child(3)')?.textContent||'';
    row.style.display=d.toLowerCase().includes(dept.toLowerCase())?'':'none';
  });
}
// Load pending count into sidebar badge
async function updatePendingBadge(){
  const d=await apiGet('/admin/research/pending/count');
  if(d&&d.count!==undefined){
    const el=document.getElementById('pendingCount');
    if(el)el.textContent=d.count||'0';
  }
}
updatePendingBadge();

// Admin shortcuts
document.addEventListener('keydown',e=>{
  if(e.altKey&&e.key==='a')openAdmin();
  if(e.key==='Escape'&&document.getElementById('admin-shell').style.display==='flex')closeAdmin();
});
</script>
</body>
</html>