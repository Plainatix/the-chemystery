import os
from datetime import timedelta

from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory, session
from pymongo.errors import PyMongoError
from werkzeug.exceptions import HTTPException

import db

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv(
    "FLASK_SECRET_KEY", "chemystery-arkana-secret-2026-forensic"
)
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.permanent_session_lifetime = timedelta(days=7)


def _get_logged_in_user():
    username = session.get("username")
    if not username:
        return None, None
    user, save_data = db.get_user_with_save(username)
    if not user:
        session.clear()
        return None, None
    return user, save_data


def _require_admin():
    user, _ = _get_logged_in_user()
    if not user:
        return None, (
            jsonify({"ok": False, "error": "Silakan masuk terlebih dahulu."}),
            401,
        )
    if user.get("role") != "admin":
        return None, (
            jsonify({"ok": False, "error": "Akses khusus Guru / Administrator."}),
            403,
        )
    return user, None


def _format_db_error(exc: Exception) -> str:
    msg = str(exc)
    if "TLSV1_ALERT_INTERNAL_ERROR" in msg or "SSL handshake failed" in msg:
        return (
            "Gagal terhubung ke database MongoDB Atlas (TLS/SSL ditolak). "
            "Pastikan koneksi internet aktif dan IP perangkat saat ini sudah diizinkan "
            "di Network Access (IP Whitelist) MongoDB Atlas."
        )
    if "ServerSelectionTimeoutError" in type(exc).__name__ or "timed out" in msg.lower():
        return (
            "Koneksi ke database MongoDB Atlas timeout. Periksa jaringan internet, "
            "DNS, atau pengaturan IP Whitelist MongoDB Atlas."
        )
    return f"Terjadi kesalahan database: {type(exc).__name__}."


@app.errorhandler(PyMongoError)
def _handle_pymongo_error(exc):
    if request.path.startswith("/api/"):
        return jsonify({"ok": False, "error": _format_db_error(exc)}), 503
    return _format_db_error(exc), 503


@app.errorhandler(Exception)
def _handle_unexpected_error(exc):
    if isinstance(exc, HTTPException):
        if request.path.startswith("/api/"):
            return jsonify({"ok": False, "error": exc.description}), exc.code
        return exc
    if request.path.startswith("/api/"):
        return jsonify({"ok": False, "error": f"Terjadi kesalahan server: {exc}"}), 500
    raise exc


@app.before_request
def _init_db_on_api():
    if request.path.startswith("/api/"):
        try:
            db.ensure_initialized()
        except PyMongoError as exc:
            return jsonify({"ok": False, "error": _format_db_error(exc)}), 503


@app.get("/")
def index():
    return send_from_directory(app.root_path, "landing.html")


@app.get("/landing")
@app.get("/landing.html")
def landing():
    return send_from_directory(app.root_path, "landing.html")


@app.get("/materi")
@app.get("/materi/")
@app.get("/materi.html")
def materi():
    return send_from_directory(app.root_path, "materi.html")


@app.get("/materi/<slug>")
@app.get("/materi/<slug>/")
def materi_detail(slug):
    return send_from_directory(app.root_path, "materi.html")


@app.get("/game")
@app.get("/index.html")
def game():
    return send_from_directory(app.root_path, "index.html")


@app.get("/akun")
@app.get("/akun/")
@app.get("/akun.html")
def account():
    return send_from_directory(app.root_path, "akun.html")


@app.get("/admin-login")
@app.get("/admin-login.html")
def admin_login():
    return send_from_directory(app.root_path, "admin-login.html")


@app.get("/admin")
@app.get("/admin/")
@app.get("/admin.html")
def admin_dashboard():
    return send_from_directory(app.root_path, "admin.html")


@app.get("/manifest.json")
def manifest():
    return send_from_directory(app.root_path, "manifest.json")


@app.get("/sw.js")
def service_worker():
    return send_from_directory(app.root_path, "sw.js", mimetype="application/javascript")


@app.get("/audio/<path:filename>")
def serve_audio(filename):
    return send_from_directory(os.path.join(app.root_path, "audio"), filename)


@app.get("/api/health")
def api_health():
    client = db.get_client()
    client.admin.command("ping")
    return jsonify(
        {
            "ok": True,
            "databases": [
                "siswa_kelas_10",
                "siswa_kelas_11",
                "siswa_kelas_12",
                "admin_db",
            ],
        }
    )


@app.get("/api/config")
def api_config():
    return jsonify({"ok": True, "kelasOptions": db.KELAS_OPTIONS})


_RANKS = [
    (0, "Trainee"),
    (25, "Junior Investigator"),
    (50, "Chemist Detective"),
    (75, "Senior Investigator"),
    (90, "Master Analyst"),
]


def _compute_rank(best_score: int) -> str:
    rank_name = _RANKS[0][1]
    for threshold, label in _RANKS:
        if best_score >= threshold:
            rank_name = label
    return rank_name


def _extract_case_saves(save_data):
    if not isinstance(save_data, dict):
        return None, None, None
    if any(k in save_data for k in ("case1", "case2", "case3")):
        return save_data.get("case1"), save_data.get("case2"), save_data.get("case3")
    return save_data, None, None


@app.get("/api/leaderboard")
def api_leaderboard():
    kelas_filter = (request.args.get("kelas") or "").strip().upper()
    if kelas_filter and kelas_filter not in db.KELAS_OPTIONS:
        kelas_filter = ""

    users = db.get_all_users(kelas_filter=kelas_filter or None)
    entries = []
    for u in users:
        if u.get("role") == "admin":
            continue
        c1, c2, c3 = _extract_case_saves(u.get("saveData"))
        scores = []
        done_flags = []
        for c in (c1, c2, c3):
            if isinstance(c, dict):
                try:
                    sc = int(c.get("score") or 0)
                except (TypeError, ValueError):
                    sc = 0
                scores.append(max(0, sc))
                done_flags.append(bool(c.get("done")))
            else:
                scores.append(0)
                done_flags.append(False)

        total_score = sum(scores)
        best_score = max(scores)
        cases_done = sum(1 for d in done_flags if d)
        entries.append(
            {
                "username": u.get("username", ""),
                "name": u.get("name", ""),
                "kelas": u.get("kelas", ""),
                "totalScore": total_score,
                "bestScore": best_score,
                "casesDone": cases_done,
                "rank": _compute_rank(best_score),
                "caseScores": {"c1": scores[0], "c2": scores[1], "c3": scores[2]},
                "caseDone": {
                    "c1": done_flags[0],
                    "c2": done_flags[1],
                    "c3": done_flags[2],
                },
            }
        )

    entries.sort(
        key=lambda e: (
            -e["totalScore"],
            -e["casesDone"],
            -e["bestScore"],
            e["name"].lower(),
        )
    )
    return jsonify(
        {
            "ok": True,
            "entries": entries[:50],
            "kelasOptions": db.KELAS_OPTIONS,
        }
    )


@app.get("/api/auth/me")
def api_auth_me():
    user, save_data = _get_logged_in_user()
    return jsonify({"ok": True, "user": user, "saveData": save_data})


@app.post("/api/auth/login")
def api_auth_login():
    payload = request.get_json(silent=True) or {}
    res = db.authenticate_user(
        username=payload.get("username", ""),
        password=payload.get("password", ""),
        expected_role=payload.get("expectedRole"),
    )
    if not res.get("ok"):
        return jsonify(res), 401

    session.permanent = True
    session["username"] = res["user"]["username"]
    return jsonify(res)


@app.post("/api/auth/register")
def api_auth_register():
    payload = request.get_json(silent=True) or {}
    res = db.create_user(
        username=payload.get("username", ""),
        name=payload.get("name", ""),
        password=payload.get("password", ""),
        role="user",
        kelas=payload.get("kelas", ""),
    )
    if not res.get("ok"):
        return jsonify(res), 400

    session.permanent = True
    session["username"] = res["user"]["username"]
    return jsonify(res), 201


@app.post("/api/auth/logout")
def api_auth_logout():
    session.clear()
    return jsonify({"ok": True})


@app.put("/api/save")
def api_save_progress():
    user, _ = _get_logged_in_user()
    if not user:
        return jsonify({"ok": False, "error": "Sesi tidak aktif."}), 401
    if user.get("role") == "admin":
        return jsonify({"ok": False, "error": "Akun admin tidak menyimpan progres game."}), 400

    payload = request.get_json(silent=True) or {}
    save_data = payload.get("saveData")
    if save_data is not None and not isinstance(save_data, dict):
        return jsonify({"ok": False, "error": "Format data simpanan tidak valid."}), 400

    ok = db.update_save_data(user["username"], save_data)
    if not ok:
        return jsonify({"ok": False, "error": "Gagal menyimpan progres ke database."}), 500
    return jsonify({"ok": True})


@app.get("/api/admin/users")
def api_admin_list_users():
    _, err = _require_admin()
    if err:
        return err

    kelas_filter = request.args.get("kelas")
    users = db.get_all_users(kelas_filter=kelas_filter)
    return jsonify({"ok": True, "users": users})


@app.post("/api/admin/users")
def api_admin_create_user():
    _, err = _require_admin()
    if err:
        return err

    payload = request.get_json(silent=True) or {}
    res = db.create_user(
        username=payload.get("username", ""),
        name=payload.get("name", ""),
        password=payload.get("password", ""),
        role=payload.get("role", "user"),
        kelas=payload.get("kelas", ""),
    )
    if not res.get("ok"):
        return jsonify(res), 400
    return jsonify(res), 201


@app.post("/api/admin/users/<username>/reset")
def api_admin_reset_user(username):
    _, err = _require_admin()
    if err:
        return err

    ok = db.reset_user_progress(username)
    if not ok:
        return jsonify({"ok": False, "error": "Akun siswa tidak ditemukan."}), 404
    return jsonify({"ok": True})


@app.delete("/api/admin/users/<username>")
def api_admin_delete_user(username):
    admin_user, err = _require_admin()
    if err:
        return err

    res = db.delete_user(username, actor_username=admin_user["username"])
    if not res.get("ok"):
        return jsonify(res), 400
    return jsonify(res)


if __name__ == "__main__":
    db.ensure_initialized()
    port = int(os.getenv("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=False)
