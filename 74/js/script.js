let saveBtn = document.getElementById("saveBtn");
let container = document.getElementById("logContainer");

function renderLogs() {
  let stored = localStorage.getItem("danceLogs");
  let logs;

  if (stored === null || stored === "") {
    logs = [];
  } else {
    logs = JSON.parse(stored);
  }

  container.innerHTML = "";

  for (let i = 0; i < logs.length; i++) {
    let item = logs[i];

    let card = document.createElement("div");
    card.className = "log-card";

    let html = "";
    html = html + "<p><strong>曲名:</strong> " + item.song + "</p>";
    html = html + "<p><strong>練習時間:</strong> " + item.time + " 分</p>";
    html = html + "<p><strong>テーマ:</strong> " + item.theme + "</p>";
    html = html + "<p><strong>メモ:</strong> " + item.memo + "</p>";
    html = html + "<p><strong>達成度:</strong> ★" + item.rate + "</p>";
    html = html + "<p><small>" + item.date + "</small></p>";

    card.innerHTML = html;

    let delBtn = document.createElement("button");
    delBtn.className = "remove-btn";
    delBtn.textContent = "削除";

    (function(index) {
      delBtn.addEventListener("click", function() {
        removeLog(index);
      });
    })(i);

    card.appendChild(delBtn);
    container.appendChild(card);
  }
}

function removeLog(index) {
  let logsText = localStorage.getItem("danceLogs");
  let logsArray;

  if (logsText === null || logsText === "") {
    logsArray = [];
  } else {
    logsArray = JSON.parse(logsText);
  }

  logsArray.splice(index, 1);

  let newText = JSON.stringify(logsArray);
  localStorage.setItem("danceLogs", newText);

  renderLogs();
}

saveBtn.addEventListener("click", function() {
  let songInput = document.getElementById("song");
  let timeInput = document.getElementById("time");
  let themeInput = document.getElementById("theme");
  let memoInput = document.getElementById("memo");
  let rateInput = document.getElementById("rate");

  let song = songInput.value;
  let time = timeInput.value;
  let theme = themeInput.value;
  let memo = memoInput.value;
  let rate = rateInput.value;

  if (song === "" || time === "" || theme === "" || rate === "") {
    alert("必須項目を入力してください。");
    return;
  }

  let entry = {};
  entry.song = song;
  entry.time = time;
  entry.theme = theme;
  entry.memo = memo;
  entry.rate = rate;
  entry.date = new Date().toLocaleString();

  let oldText = localStorage.getItem("danceLogs");
  let list;

  if (oldText === null || oldText === "") {
    list = [];
  } else {
    list = JSON.parse(oldText);
  }

  list.push(entry);

  let saveText = JSON.stringify(list);
  localStorage.setItem("danceLogs", saveText);

  songInput.value = "";
  timeInput.value = "";
  themeInput.value = "";
  memoInput.value = "";
  rateInput.value = "";

  renderLogs();
});

renderLogs();