# 関数の一覧（書き直したもの）

引数と返すものを、ファイルごとにまとめたメモ。書き直すたびに足していく。

## 型の名前

| 型            | 中身                                                                    | 作った場所         |
| ------------- | ----------------------------------------------------------------------- | ------------------ |
| `User`        | 会員1人。`id`, `email`, `passwordHash`, `name`, `isDemo`, `createdAt`   | `auth/users.ts`    |
| `Session`     | 入館証1枚。`id`（合言葉）, `userId`, `expireAt`                         | `auth/sessions.ts` |
| `CurrentUser` | 画面に返す会員。`id`, `email`, `name`, `isDemo`（パスワードは入れない） | `auth/service.ts`  |

## options/repository.ts（選択肢）

| 関数             | 引数 | 返すもの                                                  | いつ使う                         |
| ---------------- | ---- | --------------------------------------------------------- | -------------------------------- |
| `findAllOptions` | なし | `{ origins, varieties, processes, roastLevels, flavors }` | 記録を書く画面の選択肢を出すとき |

## auth/users.ts（会員名簿の表）

| 関数                 | 引数                                           | 返すもの              | いつ使う                     |
| -------------------- | ---------------------------------------------- | --------------------- | ---------------------------- |
| `findUserByEmail`    | `email: string`                                | `User` か `undefined` | ログイン、登録               |
| `createUser`         | `data: { email, passwordHash, name, isDemo? }` | `User`                | 登録、お試しボタン           |
| `findUserById`       | `id: number`                                   | `User` か `undefined` | パスワード変更、退会         |
| `updateUser`         | `id: number`, `data: { name?, passwordHash? }` | `User`                | 名前やパスワードを変えたとき |
| `deleteUser`         | `id: number`                                   | なし                  | 退会                         |
| `deleteOldDemoUsers` | `before: Date`                                 | なし                  | 古いお試しの人を消すとき     |

## auth/sessions.ts（入館証の表）

| 関数                     | 引数                   | 返すもの                                          | いつ使う               |
| ------------------------ | ---------------------- | ------------------------------------------------- | ---------------------- |
| `createSession`          | `data: Session`        | `Session`                                         | ログイン               |
| `findSessionWithUser`    | `id: string`（合言葉） | `{ session: Session, user: User }` か `undefined` | 画面を開くたび         |
| `deleteSession`          | `id: string`（合言葉） | なし                                              | ログアウト、期限切れ   |
| `deleteSessionsByUserId` | `userId: number`       | なし                                              | パスワードを変えたとき |

## lib/session.ts, lib/password.ts（部品）

| 関数              | 引数                                       | 返すもの                         | いつ使う                       |
| ----------------- | ------------------------------------------ | -------------------------------- | ------------------------------ |
| `createSessionId` | なし                                       | `string`（ランダムな合言葉）     | 入館証を作るとき               |
| `hashPassword`    | `password: string`                         | `string`（読めない形）           | 登録、パスワード変更           |
| `verifyPassword`  | `passwordHash: string`, `password: string` | `boolean`（合っていれば `true`） | ログイン、パスワード変更、退会 |

## auth/service.ts（ログインの流れ）

| 関数             | 引数                               | 返すもの                                                                                   | いつ使う       |
| ---------------- | ---------------------------------- | ------------------------------------------------------------------------------------------ | -------------- |
| `register`       | `input: { email, password, name }` | `{ ok: true, user }` か `{ ok: false, error: "email_taken" }`                              | 会員登録       |
| `login`          | `input: { email, password }`       | `{ ok: true, sessionId, expireAt, user }` か `{ ok: false, error: "invalid_credentials" }` | ログイン       |
| `getCurrentUser` | `sessionId: string`                | `CurrentUser` か `null`                                                                    | 画面を開くたび |
| `logout`         | `sessionId: string`                | なし                                                                                       | ログアウト     |
| `changeName`     | `userId: number`, `name: string`   | `CurrentUser`                                                                              | 名前を変える   |
| `changePassword` | `userId: number`, `input: { currentPassword, newPassword }` | `{ ok: true }` か `{ ok: false, error: "demo_user" か "wrong_password" }` | パスワードを変える |
| `deleteAccount`  | `userId: number`, `password: string` | `{ ok: true }` か `{ ok: false, error: "demo_user" か "wrong_password" }` | 退会 |

## auth/middleware.ts（受付）

| 名前 | 引数 | やること | いつ使う |
|---|---|---|---|
| `requireAuth` | `c`（届いた頼み）, `next`（窓口に通す関数） | 合言葉を確かめる。だめなら 401、よければ `c.set("user", user)` して窓口に通す | 記録の窓口の前で毎回 |

窓口では `c.get("user")` で、受付が確かめた会員（`CurrentUser`）を受け取る。

## lib/validate.ts（入力を確かめる受付）

| 関数 | 引数 | 返すもの | いつ使う |
|---|---|---|---|
| `onInvalid` | `result: CheckResult`, `c: Context` | 合格なら `undefined`、だめなら 400 の答え | `validate` の中で、確かめたあと |
| `validate` | `target`（`"json"` / `"param"` / `"query"`）, `schema`（`loginSchema` など） | 受付（ミドルウェア）。返り値の型は書かない（長すぎるため） | 窓口の前で毎回 |

窓口では `c.req.valid("json")` で、確かめたあとの中身を受け取る。

## records/repository.ts（記録の表。書き直し中）

| 関数 | 引数 | 返すもの | いつ使う |
|---|---|---|---|
| `findRecordById` | `userId`, `id`（記録の番号） | 品種と風味の番号がついた記録 1 件。なければ `undefined` | 記録を 1 件開くとき |
| `deleteRecord` | `userId`, `id` | 消せたら `true`、なければ `false` | 記録を消すとき |
| `findVarietyIds`（外に出さない） | `recordId` | 品種の番号のリスト（例：`[11, 12]`） | `attachTags` の中で |
| `findFlavorIds`（外に出さない） | `recordId` | 風味の番号のリスト | `attachTags` の中で |
| `attachTags`（外に出さない） | `record`（記録の表の 1 行） | `record` に `varietyIds` と `flavorIds` を足したもの | `findRecordById` の中で |

## 引数の書き方のちがい

| 形               | 例                                                  | 中で使うとき                    |
| ---------------- | --------------------------------------------------- | ------------------------------- |
| 1つだけ渡す      | `getCurrentUser(sessionId: string)`                 | `sessionId`                     |
| 箱にまとめて渡す | `login(input: { email: string; password: string })` | `input.email`, `input.password` |
| 2つ渡す          | `updateUser(id: number, data: { ... })`             | `id`, `data`                    |
