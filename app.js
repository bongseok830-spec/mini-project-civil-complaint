const form = document.querySelector("#민원접수시스템");
const 민원목록 = [];

// 목록 표시 함수 (재사용)
const 목록표시 = (목록) => {
  document.querySelector("#목록결과").innerHTML = 목록
    .map(
      (민원) =>
        `<p>${민원.긴급 ? "🔴" : "🟢"} ${민원.번호}. ${민원.이름} — ${민원.유형} (${민원.동}) | ${민원.긴급 ? "긴급" : "일반"}</p>`,
    )
    .join("");
};

// 현황 표시 함수 (재사용)
const 현황표시 = () => {
  const 긴급만 = 민원목록.filter((민원) => 민원.긴급);
  document.querySelector("#현황전체").innerHTML = `전체: ${민원목록.length}건`;
  document.querySelector("#현황긴급").innerHTML = `긴급: ${긴급만.length}건`;
  document.querySelector("#현황일반").innerHTML =
    `일반: ${민원목록.length - 긴급만.length}건`;
};

// 민원 접수
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#이름").value.trim();
  const category = document.querySelector("#유형").value;
  const village = document.querySelector("#동").value.trim();
  const urgent = document.querySelector("#긴급여부").checked;

  if (name === "" || category === "" || village === "") {
    alert("모든 내용을 입력하세요.");
    return;
  }

  민원목록.push({
    번호: 민원목록.length + 1,
    이름: name,
    유형: category,
    동: village,
    긴급: urgent,
  });

  목록표시(민원목록);
  현황표시();

  document.querySelector("#이름").value = "";
  document.querySelector("#유형").value = "";
  document.querySelector("#동").value = "";
  document.querySelector("#긴급여부").checked = false;
});

// 필터 버튼
document.querySelector("#필터전체").addEventListener("click", () => {
  목록표시(민원목록);
});

document.querySelector("#필터긴급").addEventListener("click", () => {
  목록표시(민원목록.filter((민원) => 민원.긴급));
});

document.querySelector("#필터일반").addEventListener("click", () => {
  목록표시(민원목록.filter((민원) => !민원.긴급));
});
