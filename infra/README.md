# Hosting

The Pulumi program provisions a private S3 origin, CloudFront with origin access control, an ACM certificate, Route 53 records, and a GitHub Actions OIDC deployment role. It follows the Shell Explain hosting pattern. No stack has been created or applied.

Configure `domain`, `siteBucketName`, `accountId`, and the GitHub OIDC subject prefix explicitly for the intended repository. The target domain needs to be chosen before provisioning. Verify the AWS account with `aws sts get-caller-identity --profile ninegene` and verify the Pulumi stack, provider configuration, and preview before any write. Infrastructure changes, DNS, and production deploys require explicit approval under the workspace instructions.

The manually dispatched deployment workflow needs a `production` environment with `SITE_URL`, `SITE_BUCKET`, and `CLOUDFRONT_DISTRIBUTION_ID` variables and the `AWS_ACCOUNT_ID` secret. It builds and checks the site before uploading. It retains old files so existing versioned lesson URLs and cached assets remain available. Review and verify settings against the stack outputs before authorizing a deployment.

Run `npm ci --prefix infra/pulumi`, `npm run typecheck --prefix infra/pulumi`, and `npm test --prefix infra/pulumi` locally. The directory rewrite tests cover nested lesson URLs.
