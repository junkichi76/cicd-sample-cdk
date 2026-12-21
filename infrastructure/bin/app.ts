import { App, Stage } from "aws-cdk-lib";
import { SampleStack } from "../lib/sample-stack.js";

const app = new App();

// 環境ごとに Stage を作る。CD のワークフローは Stage の id（dev・stg・prod）と env のアカウント・リージョンを読む。
// アカウント ID は見本ではプレースホルダー。試験用のリポジトリでは、ワークフローの最初にリポジトリの変数で置き換える。
const environments = {
  dev: { account: "111111111111", region: "ap-northeast-1" },
} as const;

for (const [id, env] of Object.entries(environments)) {
  const stage = new Stage(app, id, { env });
  new SampleStack(stage, "CicdSample", { stackName: `CicdSample-${id}`, envName: id });
}
