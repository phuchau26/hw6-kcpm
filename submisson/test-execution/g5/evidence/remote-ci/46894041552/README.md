# Remote CI Evidence — Run 46894041552

Nguồn: GitHub Actions official regression run [46894041552](https://github.com/phuchau26/hw6-kcpm/actions/runs/46894041552), commit `2d2e65a`.

- `login.json/html` và `login-console.txt`: 15 requests, 17 assertions, 0 failed.
- `checkout.json/html` và `checkout-console.txt`: 6 requests, 6 assertions, 2 failed.
- `admin.json/html` và `admin-console.txt`: 4 requests, 2 assertions, 1 failed.
- `suite-exits.txt`: `login_exit=0`, `checkout_exit=1`, `admin_exit=1`.
- `sut-startup.txt`: documented seed/startup confirmation.

Các bản sao này được tải từ artifact thật, sau đó redact lần hai trước khi lưu trong submission: password, token/JWT và email fixture bị thay bằng marker. `verify_ci_evidence.js` đã được chạy độc lập trên cả ba JSON: Login 15/15, Checkout 6/6 và Admin 4/4 request có `X-Student-Id: 23120252`.
