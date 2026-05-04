// データベースに入れたり、良く使うデータについては、
// 型や構造を定義するクラスであるエンティティを別に作成するとよい
export class User {
    id!: string;
    email!: string;
    name!: string;

    constructor(data: User) {
        Object.assign(this, data);
    }
}
