:root { --panel: #ffffff; --border: #d7dde5; --text: #1f2937; }
* { box-sizing: border-box; }
body { margin: 0; font-family: Arial, Helvetica, sans-serif; color: var(--text); background: #f5f7fa; }
header { display: flex; gap: 16px; justify-content: space-between; align-items: center; padding: 12px 16px; background: var(--panel); border-bottom: 1px solid var(--border); }
h1 { margin: 0 0 4px; font-size: 20px; }
p { margin: 0; }
.buttons { display: flex; gap: 8px; flex-wrap: wrap; }
button { border: 1px solid var(--border); border-radius: 7px; background: #fff; padding: 8px 10px; cursor: pointer; }
button:hover { background: #eef3f8; }
main { display: grid; grid-template-columns: 310px 1fr; height: calc(100vh - 74px); }
aside { padding: 14px; background: var(--panel); border-right: 1px solid var(--border); overflow: auto; }
aside h2 { margin: 16px 0 8px; font-size: 16px; }
aside h2:first-child { margin-top: 0; }
label { display: block; margin: 10px 0; line-height: 1.35; }
#map { min-height: 500px; }
.legend-row { display: flex; align-items: center; gap: 9px; margin: 8px 0; }
.dot { width: 15px; height: 15px; border-radius: 50%; display: inline-block; border: 2px solid white; box-shadow: 0 0 0 1px rgba(0,0,0,.25); }
.green { background: #2ca25f; }
.yellow { background: #f4d03f; }
.red { background: #d73027; }
.gray { background: #8c8c8c; }
.note { margin-top: 16px; font-size: 13px; color: #56616f; line-height: 1.4; }
.popup-title { font-weight: 700; margin-bottom: 6px; }
.popup-row { margin: 3px 0; }
@media (max-width: 760px) {
  header { align-items: flex-start; flex-direction: column; }
  main { grid-template-columns: 1fr; grid-template-rows: auto 1fr; height: auto; }
  aside { border-right: 0; border-bottom: 1px solid var(--border); }
  #map { height: 70vh; }
}
