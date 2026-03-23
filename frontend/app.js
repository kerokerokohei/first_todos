// =============================================
// 🔧 接続設定
// =============================================
// 【MVP】同じPCで動かす場合:
const API_BASE_URL = "http://localhost:3000";

// 【LAN接続】別PCにバックエンドがある場合:
// バックエンドPCのIPアドレスに変更してください
// 例: const API_BASE_URL = "http://192.168.1.100:3000";
// =============================================

// 現在選択中のユーザーID（nullの場合は未選択）
let selectedUserId = null;

// =============================================
// ユーザー関連の処理
// =============================================

/**
 * ユーザー一覧をAPIから取得して表示する（実装済み）
 * これを参考にして、createUser() と loadTodos() を実装しよう
 */
async function loadUsers() {
  const response = await fetch(`${API_BASE_URL}/api/users`);
  const users = await response.json();
  renderUsers(users);
}

/**
 * 新しいユーザーを作成する
 *
 * TODO: 以下の処理を実装してください
 *
 * 手順:
 *   1. フォームから name と email の値を取得する
 *   2. どちらかが空なら alert() でエラーを表示して return する
 *   3. fetch() を使って POST /api/users を呼び出す
 *      - method: "POST"
 *      - headers: { "Content-Type": "application/json" }
 *      - body: JSON.stringify({ name, email })
 *   4. 成功したらフォームをリセットして loadUsers() を呼ぶ
 *
 * ヒント:
 *   const name = document.getElementById("user-name").value.trim();
 *   const response = await fetch(`${API_BASE_URL}/api/users`, {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify({ name, email }),
 *   });
 */
async function createUser() {
  // ここに実装してください ↓

  alert("createUser() はまだ実装されていません！");
}

/**
 * ユーザー一覧をHTMLに描画する（実装済み）
 */
function renderUsers(users) {
  const list = document.getElementById("user-list");
  list.innerHTML = "";

  if (users.length === 0) {
    list.innerHTML = '<li style="color:#aaa; font-size:0.9rem; padding:8px;">ユーザーがいません</li>';
    return;
  }

  users.forEach((user) => {
    const li = document.createElement("li");
    li.className = "user-item" + (user.id === selectedUserId ? " active" : "");
    li.innerHTML = `
      <div class="user-name">${escapeHtml(user.name)}</div>
      <div class="user-email">${escapeHtml(user.email)}</div>
    `;
    li.addEventListener("click", () => selectUser(user));
    list.appendChild(li);
  });
}

/**
 * ユーザーを選択する（実装済み）
 */
function selectUser(user) {
  selectedUserId = user.id;
  document.getElementById("selected-user-name").textContent = user.name;
  document.getElementById("todos-section").style.display = "block";
  document.getElementById("empty-state").style.display = "none";

  // ユーザー一覧の選択状態を更新
  document.querySelectorAll(".user-item").forEach((el) => {
    el.classList.toggle("active", el.querySelector(".user-email").textContent === user.email);
  });

  loadTodos();
}

// =============================================
// Todo関連の処理
// =============================================

/**
 * 選択中のユーザーのTodo一覧をAPIから取得して表示する
 *
 * TODO: 以下の処理を実装してください
 *
 * 手順:
 *   1. selectedUserId が null なら何もしない（return）
 *   2. fetch() を使って GET /api/todos?userId=<selectedUserId> を呼び出す
 *   3. レスポンスを JSON として取得する
 *   4. renderTodos() を呼んで一覧を表示する
 *
 * ヒント:
 *   const response = await fetch(`${API_BASE_URL}/api/todos?userId=${selectedUserId}`);
 *   const todos = await response.json();
 *   renderTodos(todos);
 */
async function loadTodos() {
  // ここに実装してください ↓

  console.log("loadTodos() はまだ実装されていません！");
}

/**
 * 新しいTodoを作成する（実装済み）
 */
async function createTodo() {
  const input = document.getElementById("todo-input");
  const title = input.value.trim();

  if (!title) {
    alert("タイトルを入力してください");
    return;
  }

  if (!selectedUserId) {
    alert("ユーザーを選択してください");
    return;
  }

  const response = await fetch(`${API_BASE_URL}/api/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, userId: selectedUserId }),
  });

  if (!response.ok) {
    alert("Todoの作成に失敗しました");
    return;
  }

  input.value = "";
  await loadTodos();
}

/**
 * TodoのHTMLを描画する（実装済み）
 */
function renderTodos(todos) {
  const list = document.getElementById("todo-list");
  list.innerHTML = "";

  if (todos.length === 0) {
    list.innerHTML = '<li style="color:#aaa; font-size:0.9rem; padding:8px;">Todoがありません。追加してみましょう！</li>';
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");
    li.innerHTML = `
      <input type="checkbox" ${todo.completed ? "checked" : ""}
             onchange="toggleTodo(${todo.id}, this.checked)">
      <span class="todo-title">${escapeHtml(todo.title)}</span>
      <button class="btn-delete" onclick="deleteTodo(${todo.id})">削除</button>
    `;
    list.appendChild(li);
  });
}

/**
 * Todoの完了状態を切り替える（実装済み）
 */
async function toggleTodo(id, completed) {
  await fetch(`${API_BASE_URL}/api/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });
  await loadTodos();
}

/**
 * Todoを削除する（実装済み）
 */
async function deleteTodo(id) {
  if (!confirm("このTodoを削除しますか？")) return;

  const response = await fetch(`${API_BASE_URL}/api/todos/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    alert("削除に失敗しました");
    return;
  }

  await loadTodos();
}

// =============================================
// ユーティリティ
// =============================================

/**
 * XSS対策: HTMLの特殊文字をエスケープする
 */
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// =============================================
// イベントリスナーの設定
// =============================================
document.addEventListener("DOMContentLoaded", () => {
  // ユーザー作成フォームのsubmitイベント
  document.getElementById("user-form").addEventListener("submit", (e) => {
    e.preventDefault();
    createUser();
  });

  // Todo作成フォームのsubmitイベント
  document.getElementById("todo-form").addEventListener("submit", (e) => {
    e.preventDefault();
    createTodo();
  });

  // 初期データ読み込み
  loadUsers();
});
