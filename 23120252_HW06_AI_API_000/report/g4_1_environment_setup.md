# G4.1 — Environment Setup

## Status

**PASS (hạ tầng smoke);** chưa phải kết quả thực thi official test suite.

## Discovery thực tế

| Hạng mục | Kết quả |
| --- | --- |
| Submission freeze kế thừa | `641a632` |
| SUT repository / commit | `eshop-sut`, `85af3ba` |
| Base URL | `http://localhost:3000` — được nêu trong `api_specification.md` và SRS README |
| Backend | Node.js + Express + SQLite; `database.sqlite` đã tồn tại |
| Node.js / npm | `v24.11.0` / `11.8.0` |
| Git | `2.49.0.windows.1` |
| Newman | `6.2.3` |
| Newman HTML reporter | `newman-reporter-htmlextra@1.23.1` |
| Postman CLI | Không phát hiện executable `postman`; không cần cho Newman smoke |
| Docker / Compose | `29.2.1` / `v5.0.2`; không được setup guide yêu cầu cho backend này |

Đã đọc `setup_guide.md`, `README.md` (SRS) và `api_specification.md` trước khi khởi động. Setup guide yêu cầu Node.js ≥18, `npm install`, và `node server.js`; không yêu cầu Docker. `run_servers.sh` chứa đường dẫn macOS cứng, nên không dùng trên Windows.

## Khởi động SUT

1. Lần `npm ci` đầu tiên bị `EPERM` khi spawn/cleanup trong sandbox; lệnh được chạy lại với quyền môi trường cần thiết và hoàn tất: 135 packages được cài. npm báo 5 dependency vulnerabilities (1 moderate, 2 high, 2 critical); không chạy `npm audit fix` và không sửa dependency/source SUT.
2. Không chạy `node database.js`: file `backend/database.sqlite` đã tồn tại và setup guide chỉ yêu cầu seed ở lần đầu/reset. Giữ nguyên fixture/database hiện có.
3. Khởi động documented backend command `node server.js` trong `HW6/eshop-sut/backend` (process PID 20304, cửa sổ ẩn).
4. Xác minh port `3000` đang `LISTENING` tại `2026-12-01 21:10:01` (UTC+07).

## Infrastructure đã tạo

| Artifact | Mục đích |
| --- | --- |
| `test-execution/g4.1/HW06_G4.1_Smoke.postman_collection.json` | Collection smoke gồm Login, protected Cart, Admin Login, Admin orders. Collection-level pre-request script upsert `X-Student-Id`. |
| `test-execution/g4.1/HW06_G4.1.environment.template.json` | Template không có credential/JWT thật. |
| `test-execution/g4.1/evidence/` | Chỉ chứa console, JSON và HTML report đã redaction, cùng observed response shapes. |

Mọi request trong collection (setup/target/verification) nhận header `X-Student-Id: 23120252` qua collection-level script. Local environment chứa credential runtime không được commit và được ignore. Không commit JWT, password, `node_modules`, raw report hoặc script tạm.

## Credential và scope an toàn

SRS README cung cấp test User và Admin. Có mâu thuẫn historical với `setup_guide.md` về Admin password; smoke dùng giá trị từ SRS README (đã redact khỏi submission) và đã xác thực thành công. Đây là observation environment, không thay đổi ambiguity đã ghi ở G1–G3. Không có production URL/data; chỉ `localhost` và fixture SQLite kèm SUT.
