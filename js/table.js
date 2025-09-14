const tbody = document.querySelector("#dataTable tbody");

// 진행 상태 텍스트 출력 함수
function getStatusText(status) {
    if (status === "not-started") return "시작 전";
    if (status === "in-progress") return "진행 중";
    if (status === "done") return "완료";
}

// 상태 텍스트 변환 함수 (Boolean 형식일 때)
// function getStatusText(status) {
//     return status ? "완료" : "시작 전";
// }

// 출력!!
datas.forEach((data) => {
    const row = document.createElement("tr");

    const no = document.createElement("td");
    const todo = document.createElement("td");
    const summary = document.createElement("td");
    const checkboxCell = document.createElement("td");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = data.status !== "not started";
    checkboxCell.appendChild(checkbox);

    no.textContent = data.no;
    todo.textContent = data.todo;
    summary.textContent = data.summary;

    // 상태 텍스트
    const statusCell = document.createElement("td");
    statusCell.textContent = getStatusText(data.status);

    // 체크박스 초기 상태
    if (data.status === "not-started") {
        checkbox.checked = false;
    } else {
        checkbox.checked = true;
    }

    // 체크박스 클릭 이벤트
    // checkbox.addEventListener("change", () => {
    //     data.status = checkbox.checked;
    //     statusCell.textContent = getStatusText(data.status);
    // })
    checkbox.addEventListener("change", () => {
        if (data.status === "not-started") {
            data.status = "in-progress";
            checkbox.checked = true;
        } else if (data.status === "in-progress") {
            data.status = "done";
            checkbox.checked = true;
        } else {
            data.status = "not-started";
            checkbox.checked = false;
        }
        statusCell.textContent = getStatusText(data.status);
    })


    row.appendChild(no);
    row.appendChild(todo);
    row.appendChild(summary);
    row.appendChild(checkboxCell);
    row.appendChild(statusCell);

    tbody.appendChild(row);
});
