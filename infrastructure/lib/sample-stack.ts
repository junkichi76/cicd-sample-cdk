import { Stack, type StackProps } from "aws-cdk-lib";
import { StringParameter } from "aws-cdk-lib/aws-ssm";
import type { Construct } from "constructs";

export interface SampleStackProps extends StackProps {
  readonly envName: string;
}

// CD の流れ（変更セットの作成 → 承認 → 実行）を試すだけのスタック。費用のかからない SSM のパラメータを 1 つ置く。
export class SampleStack extends Stack {
  constructor(scope: Construct, id: string, props: SampleStackProps) {
    super(scope, id, props);
    new StringParameter(this, "Version", {
      parameterName: `/cicd-sample/${props.envName}/version`,
      stringValue: "1",
    });
  }
}
