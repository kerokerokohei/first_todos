# jj autosave

`jj` や Git の hook だけでは「エディタでファイルを保存した瞬間」は拾えません。  
そのため、このリポジトリではローカル polling watcher で変更を検知し、変更が落ち着いたら `jj commit` を自動実行する構成にします。

## 起動

```bash
node scripts/jj-autosave.mjs
```

常駐させたい場合は `tmux` で別 pane/tab に置くのが簡単です。

```bash
tmux new-session -s jj-autosave 'cd /Users/skohei/Desktop/develop/first_todos && node scripts/jj-autosave.mjs'
```

## 動作

- `.git/`, `.jj/`, `backend/node_modules/` は無視します
- 1.5 秒ごとに変更を走査し、保存が連続した場合はさらに 1.2 秒デバウンスして 1 回の `jj commit` にまとめます
- 変更がない場合は commit しません
- メッセージは `autosave <ISO日時>: <変更ファイル一覧>` 形式です

## 履歴整理

開発中は autosave commit を細かく積み、GitHub に出す前に `jj squash`, `jj rebase`, `jj describe` などで履歴を整理する前提です。

例:

```bash
jj log
jj squash -r 'description(glob:"autosave *")'
jj describe -m "Implement todo persistence"
```

autosave を大量に積む運用では、最終的な公開前に履歴をまとめる前提で使うのが妥当です。
