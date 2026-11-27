/* Korea in Numbers — table tools: search, sort, reset and CSV download.
   Every section table gets the same toolbar, and every control works:
   search filters rows live, the sort menu and the column headers sort,
   reset restores the original order, CSV downloads the rows on show. */
'use strict';

/* Numeric value of a cell: strips currency, commas, percent signs and
   dashes; a lone dash counts as "no figure" and sorts last. */
function cellNumber(text) {
  var t = text.replace(/[₩,%\s]/g, '').replace(/,/g, '');
  if (t === '—' || t === '' || t === '-') return null;
  var n = parseFloat(t);
  return isNaN(n) ? null : n;
}

function cellText(row, col) {
  var cell = row.cells[col];
  return cell ? cell.textContent.trim() : '';
}

function sortRows(rows, col, type, dir) {
  return rows.slice().sort(function (a, b) {
    var av = cellText(a, col), bv = cellText(b, col);
    if (type === 'num') {
      var an = cellNumber(av), bn = cellNumber(bv);
      if (an === null && bn === null) return 0;
      if (an === null) return 1;
      if (bn === null) return -1;
      return dir * (an - bn);
    }
    var cmp = av.localeCompare(bv, 'en');
    return dir * cmp;
  });
}

function csvEscape(text) {
  var t = String(text).replace(/"/g, '""');
  return /[",\n]/.test(t) ? '"' + t + '"' : t;
}

/* Build the CSV text of a table's currently visible rows. Exported on
   window so it can be checked without a download. */
function tableCsvText(table) {
  var lines = [];
  var head = Array.prototype.map.call(table.tHead.rows[0].cells, function (c) {
    return csvEscape(c.textContent.trim());
  });
  lines.push(head.join(','));
  Array.prototype.forEach.call(table.tBodies[0].rows, function (row) {
    if (row.style.display === 'none') return;
    var cells = Array.prototype.map.call(row.cells, function (c) {
      return csvEscape(c.textContent.trim());
    });
    lines.push(cells.join(','));
  });
  return lines.join('\n');
}

function downloadCsv(table, filename) {
  var text = tableCsvText(table);
  var blob = new Blob([text], { type: 'text/csv;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 500);
}

/* Wire one toolbar (the .table-tools block naming a table id) to its table. */
function initTableTools(tools) {
  var table = document.getElementById(tools.getAttribute('data-table'));
  if (!table) return;
  var tbody = table.tBodies[0];
  var search = tools.querySelector('input[type="search"]');
  var sortSelect = tools.querySelector('select');
  var resetBtn = tools.querySelector('.reset-btn');
  var csvBtn = tools.querySelector('.csv-btn');
  var headers = Array.prototype.slice.call(table.tHead.rows[0].cells);
  var original = Array.prototype.slice.call(tbody.rows);

  // Sort menu: default order, then high-to-low and low-to-high (or A-Z /
  // Z-A for text columns) for every sortable column.
  headers.forEach(function (th, col) {
    var type = th.getAttribute('data-sort');
    if (!type) return;
    var label = th.textContent.trim();
    var up = document.createElement('option');
    var down = document.createElement('option');
    if (type === 'num') {
      up.value = col + ':1'; up.textContent = label + ' — low to high';
      down.value = col + ':-1'; down.textContent = label + ' — high to low';
    } else {
      up.value = col + ':1'; up.textContent = label + ' — A to Z';
      down.value = col + ':-1'; down.textContent = label + ' — Z to A';
    }
    sortSelect.appendChild(up);
    sortSelect.appendChild(down);
  });

  function applySort(col, type, dir) {
    var sorted = sortRows(Array.prototype.slice.call(tbody.rows), col, type, dir);
    sorted.forEach(function (row) { tbody.appendChild(row); });
    headers.forEach(function (th) { th.classList.remove('sorted-asc', 'sorted-desc'); });
    headers[col].classList.add(dir === 1 ? 'sorted-asc' : 'sorted-desc');
  }

  function applySearch() {
    var q = search.value.trim().toLowerCase();
    var anyVisible = false;
    Array.prototype.forEach.call(tbody.rows, function (row) {
      var hit = q === '' || row.textContent.toLowerCase().indexOf(q) !== -1;
      row.style.display = hit ? '' : 'none';
      if (hit) anyVisible = true;
    });
    var note = table.parentElement.querySelector('.no-rows');
    if (!anyVisible) {
      if (!note) {
        note = document.createElement('p');
        note.className = 'no-rows';
        note.textContent = 'No rows match that search. Clear the search or press Reset.';
        table.parentElement.appendChild(note);
      }
    } else if (note) {
      note.remove();
    }
  }

  function resetAll() {
    search.value = '';
    sortSelect.value = '';
    original.forEach(function (row) { tbody.appendChild(row); row.style.display = ''; });
    headers.forEach(function (th) { th.classList.remove('sorted-asc', 'sorted-desc'); });
    var note = table.parentElement.querySelector('.no-rows');
    if (note) note.remove();
  }

  sortSelect.addEventListener('change', function () {
    if (!sortSelect.value) { resetAll(); return; }
    var parts = sortSelect.value.split(':');
    var col = Number(parts[0]);
    var dir = Number(parts[1]);
    applySort(col, headers[col].getAttribute('data-sort'), dir);
  });

  headers.forEach(function (th, col) {
    th.addEventListener('click', function () {
      var type = th.getAttribute('data-sort');
      if (!type) return;
      var dir = th.classList.contains('sorted-asc') ? -1 : 1;
      sortSelect.value = col + ':' + dir;
      applySort(col, type, dir);
    });
  });

  search.addEventListener('input', applySearch);
  resetBtn.addEventListener('click', resetAll);
  csvBtn.addEventListener('click', function () {
    downloadCsv(table, table.id + '.csv');
  });
}

function initAllTables() {
  Array.prototype.forEach.call(
    document.querySelectorAll('.table-tools'),
    initTableTools
  );
}
