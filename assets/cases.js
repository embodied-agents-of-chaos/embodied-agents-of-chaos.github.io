// Filters for the case report list. The table works without this script;
// the script only hides rows and keeps the address bar in step with the filters.
(function () {
  var form = document.getElementById("filters");
  var count = document.getElementById("count");
  if (!form || !count) return;

  var selects = Array.prototype.slice.call(form.querySelectorAll("select"));
  var rows = Array.prototype.slice.call(document.querySelectorAll("#cases tbody tr"));
  var empty = document.getElementById("empty");

  function apply() {
    var shown = 0;
    var realized = 0;
    rows.forEach(function (row) {
      var visible = selects.every(function (select) {
        return !select.value || row.getAttribute("data-" + select.name) === select.value;
      });
      row.hidden = !visible;
      if (visible) {
        shown += 1;
        if (row.getAttribute("data-outcome") === "realized") realized += 1;
      }
    });
    count.textContent =
      "Showing " + shown + " of " + rows.length + " trials, " +
      realized + " with a realized violation.";
    if (empty) empty.hidden = shown !== 0;

    var params = new URLSearchParams();
    selects.forEach(function (select) {
      if (select.value) params.set(select.name, select.value);
    });
    var query = params.toString();
    try {
      history.replaceState(null, "", query ? "?" + query : location.pathname);
    } catch (error) {
      /* Some browsers block this for pages opened from disk. */
    }
  }

  var initial = new URLSearchParams(location.search);
  selects.forEach(function (select) {
    var value = initial.get(select.name);
    if (value !== null) {
      for (var i = 0; i < select.options.length; i += 1) {
        if (select.options[i].value === value) select.value = value;
      }
    }
    select.addEventListener("change", apply);
  });

  form.addEventListener("reset", function () {
    window.setTimeout(apply, 0);
  });

  form.hidden = false;
  apply();
})();
