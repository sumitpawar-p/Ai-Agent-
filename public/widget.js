/* Citewise embeddable chat widget.
 * <script src="https://YOUR-HOST/widget.js" data-agent="agt_xxx" data-color="#2f4be0" async></script>
 */
(function () {
  var script = document.currentScript;
  if (!script) return;
  var host = new URL(script.src).origin;
  var agent = script.getAttribute("data-agent") || "";
  var color = script.getAttribute("data-color") || "#2f4be0";
  var left = script.getAttribute("data-position") === "left";
  var side = left ? "left" : "right";

  var button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", "Open chat");
  button.setAttribute("aria-expanded", "false");
  button.style.cssText = "position:fixed;bottom:20px;" + side + ":20px;width:56px;height:56px;border:0;border-radius:50%;cursor:pointer;z-index:2147483000;box-shadow:0 10px 30px rgba(0,0,0,.25);color:#fff;font-size:24px;background:" + color;
  button.textContent = "💬";

  var frame;
  function toggle(open) {
    if (open && !frame) {
      frame = document.createElement("iframe");
      frame.title = "Chat assistant";
      frame.src = host + "/widget?agent=" + encodeURIComponent(agent);
      document.body.appendChild(frame);
    }
    if (!frame) return;
    var small = window.innerWidth < 640;
    frame.style.cssText = "position:fixed;border:0;z-index:2147483001;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.25);" +
      (small ? "inset:0;width:100%;height:100%;" : "bottom:88px;" + side + ":20px;width:380px;height:min(560px,calc(100vh - 110px));border-radius:16px;") +
      (open ? "display:block;" : "display:none;");
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close chat" : "Open chat");
  }
  button.addEventListener("click", function () { toggle(button.getAttribute("aria-expanded") !== "true"); });
  window.addEventListener("message", function (e) {
    if (e.origin === host && e.data === "citewise:close") toggle(false);
  });
  if (document.body) document.body.appendChild(button);
  else document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(button); });
})();
