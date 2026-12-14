①【このシステムはどのような業務を支援するシステムか（3行以内）】
社内のノートPCやプロジェクターなどの備品の貸出・返却を管理するシステム。
管理者が備品の登録・貸出・返却を記録し、一般社員は備品の情報や自分の貸出状況を確認できる。
また、返却期限を過ぎた備品を把握し、延滞管理もする。

②【items・users・loans の関係を、外部キーを踏まえて説明せよ】
・items：テーブルは備品の情報。
・users：テーブルは社員の情報。
・loans：テーブルは貸出履歴。
loans テーブルの「item_id」は「items.id」を参照し、「user_id」は「users.id」を参照する外部キー。

③【備品の状態にはどのような値があり、どの操作でどう変わるか。許可されない操作を2つ挙げよ】
・available：貸出可能
・lent：貸出中
・retired：廃棄済み
貸出：available → lent
返却：lent → available
廃棄：available → retired
・許可されない操作
貸出中の備品を廃棄すること。
廃棄済みの備品を再度貸出可能にしたり、貸し出したりすること。

④【貸出の記録で、どのテーブルがどの順番で更新されるか。途中で失敗したらどうなるか】
①loansテーブルに貸出情報をINSERTする。
②itemsテーブルの対象備品の「status」を「lent」にUPDATEする。
途中でエラーが発生した場合、トランザクションによって処理をロールバックし、500エラーを返す。

⑤【一般社員と管理者で、使える API の違いを表にまとめよ】
API	                       一般社員    管理者
POST /api/auth/login            ○         ○
POST /api/auth/logout           ○         ○
GET /api/auth/me                ○         ○
GET /api/categories             ○         ○
GET /api/users                  ○         ○
GET /api/items                  ○         ○
GET /api/items/:id              ○         ○
POST /api/items                 ○         ○
PUT /api/items/:id              ○         ○
DELETE /api/items/:id           ○         ○
POST /api/loans                 ○         ○
POST /api/loans/:id/return      ○         ○
GET /api/loans/overdue          ○         ○
GET /api/me/loans               ○         ○
GET /api/health                 ○         ○

⑥【設計書を読んで「不明確・書かれていない」と感じた点を2つ以上挙げよ（A-2 で課題管理表に起票し、自分で判断して記録する）】
・返却処理の途中でエラーが発生した場合の具体的な処理やエラー応答の記載がない。
・検索APIの「keyword」と「status」の大文字と小文字の判定と「page」と「per_page」が小数や文字列など整数以外の値が渡された場合の具体的なエラー処理が不明確。