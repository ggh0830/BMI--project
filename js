JavaScript
빈 값 검사, 목록 추가, 삭제 및 입력창 초기화를 처리합니다.

  const locationInput = document.getElementById("locationInput");
const addBtn = document.getElementById("addBtn");
const locationList = document.getElementById("locationList");

function addTodo() {
  const value = locationInput.value.trim();

  if (!value) {
    alert("주차 위치를 입력해 주세요.");
    locationInput.focus();
    return;
  }

  const item = document.createElement("li");
  item.className = "parking-item";

  const textSpan = document.createElement("span");
  textSpan.className = "parking-text";
  textSpan.textContent = value;

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "삭제";
  deleteBtn.addEventListener("click", () => {
    item.remove();
  });

  item.appendChild(textSpan);
  item.appendChild(deleteBtn);
  locationList.appendChild(item);

  locationInput.value = "";
  locationInput.focus();
}

addBtn.addEventListener("click", addTodo);

locationInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTodo();
  }
});
