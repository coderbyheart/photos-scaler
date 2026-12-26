import { App } from "aws-cdk-lib"
import { PhotosCDNStack } from "./PhotosCDNStack.ts"

export class PhotosCDNApp extends App {
  constructor(args: {
    stackName: string
    photosBucketName?: string
    imageMagickLayerBucketName: string
    continuousDeployment?: {
      repository: { owner: string; repo: string }
      gitHubOICDProviderArn: string
    }
  }) {
    super()

    new PhotosCDNStack(this, args)
  }
}
