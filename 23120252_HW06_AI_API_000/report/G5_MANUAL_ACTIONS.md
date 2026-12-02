# G5 — Manual Actions Required

Git push can trigger GitHub Actions, but this environment cannot read the private repository's Actions API/logs: unauthenticated API returns `404`, and `gh run list` fails through its configured proxy. No workflow conclusion, URL, screenshot or uploaded-artifact claim is made without student verification.

Before the official regression, configure repository secrets `HW06_CI_ADMIN_EMAIL` and `HW06_CI_ADMIN_PASSWORD` with the permitted Admin test fixture. They are intentionally not committed. After each push, open `https://github.com/phuchau26/hw6-kcpm/actions` while logged in and record the run URL and conclusion in `report/g5_ci_cd_integration.md`.

1. For commit `2f6d47d`, open **HW06 CI Passing Demonstration**; capture the successful run summary, Login job log and uploaded artifact panel. Save screenshots as `g5_ci_pass_summary.png`, `g5_ci_pass_log.png`, `g5_ci_pass_artifact.png` under `test-execution/g5/screenshots/`.
2. For the later regression commit, open **HW06 CI Official Regression**; capture the failed assertion step, its run summary and uploaded artifact panel. Save as `g5_ci_fail_summary.png`, `g5_ci_fail_log.png`, `g5_ci_fail_artifact.png` in the same directory.
3. Copy each actual run URL, timestamp and conclusion into the marked placeholders in the G5 report. Do not substitute a commit URL for a workflow-run URL.

Workflow pages: `https://github.com/phuchau26/hw6-kcpm/actions/workflows/hw06-ci-pass-demo.yml` and `https://github.com/phuchau26/hw6-kcpm/actions/workflows/hw06-ci-regression.yml`. If the regression run triggered by `4dcfd2c` failed before test execution because secrets were absent, configure the two secrets and select **Run workflow**; retain that infrastructure-failure run separately from the required assertion-failure demonstration.
