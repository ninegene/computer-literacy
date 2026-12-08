# Hosting

The Pulumi program provisions a private S3 origin, CloudFront with origin access control, an ACM certificate, Route 53 records, and a GitHub Actions OIDC deployment role. It follows the Shell Explain hosting pattern.

The `prod` stack is applied in the `ninegene` project account, and the site is live at https://computer-literacy.ninegene.com/. The stack config is in `infra/pulumi/Pulumi.prod.yaml`; its AWS account ID is an encrypted secret value, because the repository is public. `Pulumi.yaml` sets the shared state backend, `s3://ninegene-pulumi-state?region=us-east-2`. Run `aws login --profile ninegene` and set `AWS_PROFILE=ninegene` before any Pulumi command.

The stack config sets `domain`, `siteBucketName`, `accountId`, and the GitHub OIDC subject prefix for this repository. Verify the AWS account with `aws sts get-caller-identity --profile ninegene` and verify the Pulumi stack, provider configuration, and preview before any write. Infrastructure changes, DNS, and production deploys require explicit approval under the workspace instructions.

The manually dispatched deployment workflow runs only from `main` and deploys the commit that triggered it. The AWS role also trusts only the repository's `main` branch OIDC subject. The repository-level variables `SITE_URL`, `SITE_BUCKET` and `CLOUDFRONT_DISTRIBUTION_ID`, and the secret `AWS_ACCOUNT_ID`, are set. The variables come from the stack outputs (`pulumi stack output`): `SITE_URL` is `url`, `SITE_BUCKET` is `siteBucket` and `CLOUDFRONT_DISTRIBUTION_ID` is `distributionId`. `AWS_ACCOUNT_ID` is not an output: read it with `pulumi config get accountId --stack prod`. It builds and checks the site before uploading. It retains old files so existing versioned lesson URLs and cached assets remain available. Review and verify settings against the stack outputs before authorizing a deployment.

Run `npm ci --prefix infra/pulumi`, `npm run typecheck --prefix infra/pulumi`, and `npm test --prefix infra/pulumi` locally. The directory rewrite tests cover nested lesson URLs.

## Secret scanning

`Pulumi.<stack>.yaml` holds `encryptedkey`, a data key wrapped by AWS KMS, which gitleaks flags as an API key. `.gitleaks.toml` allows only a line that is exactly `encryptedkey: <value>`. It deliberately has no path rule, because gitleaks skips a whole file for an allowed path and would miss secrets added to a stack file.
