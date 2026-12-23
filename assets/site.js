/* Perfect Plumbing Today — Interactive Triage, ZIP Checker & Lead Intake Config
 * =========================================================================
 * QUICK DEPLOY CONFIGURATION (Edit these 3 lines to go live with a buyer):
 *   PHONE_DISPLAY : e.g. a real local number in "(XXX) XXX-XXXX" format (leave "" to show callback CTAs)
 *   PHONE_HREF    : e.g. "tel:+1XXXXXXXXXX" (leave "" to jump to dispatch form)
 *   FORM_ENDPOINT : e.g. "https://formspree.io/f/xxxx" or GHL webhook URL
 * ========================================================================= */
const SITE_CONFIG = {
  PHONE_DISPLAY: "",
  PHONE_HREF: "",
  FORM_ENDPOINT: "https://formspree.io/f/xyejboqk"
};

const TRIAGE_DATA = [{"id": "burst", "short_label": "Burst Pipe / Flooding", "urgency": "Emergency", "eta": "Same-day", "estimate": "$175–$450+", "title": "Burst Pipe or Active Flooding", "guidance": "Active flooding can damage floors and walls quickly. Shut off the main water supply first.", "safety_tip": "Shut off the main valve and keep water away from electrical outlets and panels."}, {"id": "sewage", "short_label": "Sewage Backup", "urgency": "High", "eta": "Same-day", "estimate": "$250–$700", "title": "Sewage Backup / Main Line Clog", "guidance": "If multiple drains back up at once, the main line is likely clogged. Stop using water and fixtures.", "safety_tip": "Avoid contact with sewage and keep children and pets away from affected areas."}, {"id": "leak", "short_label": "Active Leak", "urgency": "High", "eta": "Same-day", "estimate": "$175–$450", "title": "Dripping or Running Leak", "guidance": "Even slow leaks can cause hidden damage. Shut off the fixture valve or main if the leak is steady.", "safety_tip": "Place a bucket under the leak and move valuables away from the water."}, {"id": "nohot", "short_label": "No Hot Water", "urgency": "Medium", "eta": "Same-day to next-day", "estimate": "$150–$400 repair", "title": "No Hot Water", "guidance": "No hot water often points to a failed heating element, thermostat, pilot, or ignition component.", "safety_tip": "If you smell gas near a gas water heater, leave the home and contact your gas utility."}, {"id": "drain", "short_label": "Slow Drain", "urgency": "Low to Medium", "eta": "Same-day to next-day", "estimate": "$125–$350", "title": "Slow or Clogged Drain", "guidance": "A single slow drain is usually a localized clog that can be cleared by snaking.", "safety_tip": "Avoid harsh chemical drain openers, which can damage older pipes."}, {"id": "fixture", "short_label": "Running Toilet / Faucet", "urgency": "Low", "eta": "Next-day typical", "estimate": "$125–$350", "title": "Running Toilet or Dripping Faucet", "guidance": "Running toilets and dripping faucets waste water but are usually simple repairs.", "safety_tip": "Shut the fixture supply valve to stop a running toilet until it is repaired."}];
const ZIP_COVERAGE = {"94952": {"area": "Petaluma", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "94954": {"area": "Petaluma", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "94928": {"area": "Rohnert Park & Cotati", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "94931": {"area": "Rohnert Park & Cotati", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "95401": {"area": "Santa Rosa", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "95403": {"area": "Santa Rosa", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "95404": {"area": "Santa Rosa", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "95405": {"area": "Santa Rosa", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "95407": {"area": "Santa Rosa", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "95409": {"area": "Santa Rosa", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "94945": {"area": "Novato", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "94947": {"area": "Novato", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "94949": {"area": "Novato", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}, "95472": {"area": "Sebastopol & West Sonoma County", "note": "Submit the request form with this ZIP to be matched with an available local plumber."}};

(function () {
  "use strict";

  // 1. Upgrade dynamic phone/callback CTAs if PHONE_DISPLAY & PHONE_HREF are configured
  if (SITE_CONFIG.PHONE_DISPLAY && SITE_CONFIG.PHONE_HREF) {
    document.querySelectorAll("[data-cta-phone]").forEach(function (el) {
      el.setAttribute("href", SITE_CONFIG.PHONE_HREF);
      el.textContent = "Call " + SITE_CONFIG.PHONE_DISPLAY;
    });
  }

  // 2. Mobile navigation drawer
  var menuBtn = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 3. Interactive Emergency Triage Widget
  var triageBtns = document.querySelectorAll("[data-triage-id]");
  var triagePanel = document.getElementById("triage-result");
  function renderTriage(id) {
    var item = TRIAGE_DATA.find(function (x) { return x.id === id; }) || TRIAGE_DATA[0];
    if (!item || !triagePanel) return;
    triageBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-triage-id") === item.id));
    });
    triagePanel.innerHTML =
      '<div class="triage-meta">' +
        '<span class="tag tag-urgent">Urgency: ' + escapeHtml(item.urgency) + '</span>' +
        '<span class="tag">Typical ETA Guide: ' + escapeHtml(item.eta) + '</span>' +
        '<span class="tag">Est. Range: ' + escapeHtml(item.estimate) + '</span>' +
      '</div>' +
      '<h3 style="margin-bottom:6px">' + escapeHtml(item.title) + '</h3>' +
      '<p style="margin-bottom:10px">' + escapeHtml(item.guidance) + '</p>' +
      '<p class="muted" style="font-size:0.88rem;margin-bottom:14px"><strong>Next step:</strong> ' + escapeHtml(item.safety_tip) + '</p>' +
      '<a class="btn btn-primary btn-sm" href="#dispatch-form" data-prefill-issue="' + escapeHtml(item.title) + '">Start Request for ' + escapeHtml(item.short_label) + '</a>';

    var prefillLink = triagePanel.querySelector("[data-prefill-issue]");
    if (prefillLink) {
      prefillLink.addEventListener("click", function () {
        var sel = document.getElementById("issue-select");
        if (sel) {
          for (var i = 0; i < sel.options.length; i++) {
            if (sel.options[i].value === item.title || sel.options[i].text === item.title) {
              sel.selectedIndex = i;
              break;
            }
          }
        }
      });
    }
  }
  if (triageBtns.length && triagePanel) {
    triageBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderTriage(btn.getAttribute("data-triage-id"));
      });
    });
    renderTriage(triageBtns[0].getAttribute("data-triage-id"));
  }

  // 4. Interactive ZIP / Area Coverage Checker
  var zipForm = document.getElementById("zip-checker-form");
  var zipInput = document.getElementById("zip-checker-input");
  var zipOut = document.getElementById("zip-checker-output");
  if (zipForm && zipInput && zipOut) {
    zipForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var raw = (zipInput.value || "").trim().toLowerCase();
      var digits = raw.replace(/[^0-9]/g, "").slice(0, 5);
      var match = null;
      if (digits && ZIP_COVERAGE[digits]) {
        match = { zip: digits, info: ZIP_COVERAGE[digits] };
      } else if (raw.length >= 3) {
        var keys = Object.keys(ZIP_COVERAGE);
        for (var i = 0; i < keys.length; i++) {
          if (ZIP_COVERAGE[keys[i]].area.toLowerCase().indexOf(raw) !== -1) {
            match = { zip: keys[i], info: ZIP_COVERAGE[keys[i]] };
            break;
          }
        }
      }
      if (match) {
        zipOut.innerHTML =
          '<span class="tag tag-ok" style="margin-bottom:8px">Covered Area</span>' +
          '<div><strong>Yes — we cover ' + escapeHtml(match.info.area) + ' (' + escapeHtml(match.zip) + ').</strong> ' +
          escapeHtml(match.info.note) + '</div>';
        var formZip = document.getElementById("zip-input");
        if (formZip) formZip.value = match.zip;
      } else {
        zipOut.innerHTML =
          '<span class="tag tag-urgent" style="margin-bottom:8px">Check Nearby Availability</span>' +
          '<div>We did not find an exact match for "' + escapeHtml(raw || "that entry") +
          '" in our primary ZIP list. Submit your ZIP in the dispatch form and we will confirm if a nearby local pro can cover your location.</div>';
      }
    });
  }

  // 5. Dispatch / Quote Intake Form Handler
  document.querySelectorAll("form[data-dispatch-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var statusEl = form.querySelector(".form-status");
      var fd = new FormData(form);
      var payload = {
        service: String(fd.get("issue") || "").trim(),
        zip: String(fd.get("zip") || "").trim(),
        name: String(fd.get("name") || "").trim(),
        phone: String(fd.get("phone") || "").trim(),
        urgency: String(fd.get("urgency") || "").trim(),
        notes: String(fd.get("notes") || "").trim(),
        page: window.location.pathname,
        submitted_at: new Date().toISOString()
      };
      if (!payload.zip || !payload.name || !payload.phone) {
        if (statusEl) {
          statusEl.className = "form-status warn";
          statusEl.textContent = "Please complete your ZIP code, name, and callback phone number.";
        }
        return;
      }
      try { sessionStorage.setItem("last_dispatch_request", JSON.stringify(payload)); } catch (_) {}

      if (SITE_CONFIG.FORM_ENDPOINT) {
        if (statusEl) {
          statusEl.className = "form-status ok";
          statusEl.textContent = "Sending your dispatch request...";
        }
        fetch(SITE_CONFIG.FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        }).then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          if (statusEl) {
            statusEl.className = "form-status ok";
            statusEl.textContent = "Request received for ZIP " + payload.zip + ". An available local specialist will reach out to " + payload.phone + " with availability and an upfront estimate.";
          }
          form.reset();
        }).catch(function () {
          if (statusEl) {
            statusEl.className = "form-status warn";
            statusEl.textContent = "We could not reach the dispatch endpoint right now. Please try again in a moment.";
          }
        });
      } else {
        if (statusEl) {
          statusEl.className = "form-status ok";
          statusEl.className = "form-status warn";
            statusEl.textContent = "Online requests are not active on this site yet, so your details were NOT sent. Please try again later.";
        }
        form.reset();
      }
    });
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
