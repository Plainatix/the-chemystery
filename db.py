import os
import re
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from threading import Lock

from dotenv import load_dotenv
from pymongo import ASCENDING, MongoClient
from pymongo.errors import CollectionInvalid, DuplicateKeyError
from werkzeug.security import check_password_hash, generate_password_hash

load_dotenv()

MONGO_URI = os.getenv(
    "MONGO_URI",
    "mongodb+srv://farrelibnuk_db_user:42mexJla7obnkMEv@kimia.nrfnlnr.mongodb.net/?compressors=zlib",
)

GRADE_10_CLASSES = [f"10{chr(c)}" for c in range(ord("A"), ord("K") + 1)]  # 10A - 10K
GRADE_11_CLASSES = [f"11{chr(c)}" for c in range(ord("A"), ord("K") + 1)]  # 11A - 11K
GRADE_12_CLASSES = [f"12{chr(c)}" for c in range(ord("A"), ord("J") + 1)]  # 12A - 12J
KELAS_OPTIONS = GRADE_10_CLASSES + GRADE_11_CLASSES + GRADE_12_CLASSES

GRADE_DB_MAP = {
    "10": ("siswa_kelas_10", GRADE_10_CLASSES),
    "11": ("siswa_kelas_11", GRADE_11_CLASSES),
    "12": ("siswa_kelas_12", GRADE_12_CLASSES),
}

ADMIN_DB_NAME = "admin_db"
ADMINS_COLLECTION = "admins"
USERS_INDEX_COLLECTION = "users_index"

USERNAME_RE = re.compile(r"^[a-zA-Z0-9_.-]+$")

_client = None
_client_lock = Lock()
_initialized = False
_init_lock = Lock()


def utc_now_iso() -> str:
    """Return current UTC timestamp in ISO-8601 format."""
    return datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")


def get_client() -> MongoClient:
    """Return a singleton MongoClient connected to MongoDB Atlas."""
    global _client
    if _client is None:
        with _client_lock:
            if _client is None:
                _client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=10000)
    return _client


def get_student_location(kelas: str):
    """Map a class code like '10K' or '12J' to (db_name, collection_name)."""
    k = (kelas or "").strip().upper()
    if k not in KELAS_OPTIONS:
        return None
    grade = k[:2]
    db_name, _ = GRADE_DB_MAP[grade]
    return db_name, k


def _ensure_collection_and_index(db_name: str, coll_name: str):
    """Create collection if missing and ensure unique username index."""
    client = get_client()
    db = client[db_name]
    try:
        if coll_name not in db.list_collection_names():
            db.create_collection(coll_name)
    except CollectionInvalid:
        pass
    db[coll_name].create_index([("username", ASCENDING)], unique=True)


def _sanitize_user(doc: dict, include_save: bool = False) -> dict:
    """Strip internal MongoDB fields and password hash before returning to client."""
    if not doc:
        return None
    result = {
        "username": doc.get("username", ""),
        "name": doc.get("name", ""),
        "role": doc.get("role", "user"),
        "kelas": doc.get("kelas", ""),
        "createdAt": doc.get("createdAt"),
        "lastLogin": doc.get("lastLogin"),
    }
    if include_save:
        result["saveData"] = doc.get("saveData")
    return result


def init_databases(seed_defaults: bool = True):
    """Create all grade/admin databases and class collections, plus default accounts."""
    tasks = [
        (ADMIN_DB_NAME, ADMINS_COLLECTION),
        (ADMIN_DB_NAME, USERS_INDEX_COLLECTION),
    ]
    for db_name, classes in GRADE_DB_MAP.values():
        for kelas in classes:
            tasks.append((db_name, kelas))

    with ThreadPoolExecutor(max_workers=12) as pool:
        futures = [pool.submit(_ensure_collection_and_index, db, col) for db, col in tasks]
        for fut in futures:
            fut.result()

    if seed_defaults:
        _seed_default_accounts()


def ensure_initialized():
    """Ensure databases are initialized once per process."""
    global _initialized
    if _initialized:
        return
    with _init_lock:
        if not _initialized:
            init_databases(seed_defaults=True)
            _initialized = True


def _seed_default_accounts():
    """Create default admin and demo student accounts if they do not exist yet."""
    if not find_user_location("admin"):
        create_user(
            username="admin",
            name="Administrator Forensik",
            password="admin123",
            role="admin",
            kelas="",
        )
    if not find_user_location("detektif"):
        create_user(
            username="detektif",
            name="Investigator Siswa",
            password="user123",
            role="user",
            kelas="11A",
        )


def _all_user_collections():
    """Yield (db_name, collection_name) pairs for admin and all grade classes."""
    yield (ADMIN_DB_NAME, ADMINS_COLLECTION)
    for db_name, classes in GRADE_DB_MAP.values():
        for kelas in classes:
            yield (db_name, kelas)


def find_user_location(username: str):
    """Find (db_name, collection_name, doc) for a username using index + fallback scan."""
    u = (username or "").strip().lower()
    if not u:
        return None

    client = get_client()
    idx_coll = client[ADMIN_DB_NAME][USERS_INDEX_COLLECTION]
    idx = idx_coll.find_one({"username": u})
    if idx:
        db_name = idx.get("db")
        coll_name = idx.get("collection")
        if db_name and coll_name:
            doc = client[db_name][coll_name].find_one({"username": u})
            if doc:
                return db_name, coll_name, doc

    # Fallback: scan collections in parallel in case records were inserted directly in Atlas
    def _check_coll(pair):
        db_n, col_n = pair
        d = client[db_n][col_n].find_one({"username": u})
        return (db_n, col_n, d) if d else None

    with ThreadPoolExecutor(max_workers=12) as pool:
        for res in pool.map(_check_coll, list(_all_user_collections())):
            if res is not None:
                db_n, col_n, d = res
                idx_coll.update_one(
                    {"username": u},
                    {
                        "$set": {
                            "username": u,
                            "db": db_n,
                            "collection": col_n,
                            "role": d.get("role", "user"),
                            "kelas": d.get("kelas", ""),
                        }
                    },
                    upsert=True,
                )
                return db_n, col_n, d

    return None


def get_user_with_save(username: str):
    """Return (sanitized_user, saveData) for a username, or (None, None)."""
    found = find_user_location(username)
    if not found:
        return None, None
    _, _, doc = found
    return _sanitize_user(doc, include_save=False), doc.get("saveData")


def authenticate_user(username: str, password: str, expected_role: str = None):
    """Verify credentials against MongoDB and update lastLogin."""
    u = (username or "").strip().lower()
    p = password or ""
    if not u or not p:
        return {"ok": False, "error": "Username dan kata sandi wajib diisi."}

    found = find_user_location(u)
    if not found:
        return {
            "ok": False,
            "error": "Akun tidak ditemukan. Silakan periksa kembali atau daftar akun baru.",
        }

    db_name, coll_name, doc = found
    stored_hash = doc.get("passwordHash", "")
    # Support legacy plaintext 'password' field only if imported manually without hash
    valid_pw = (
        check_password_hash(stored_hash, p)
        if stored_hash
        else (doc.get("password") == p)
    )
    if not valid_pw:
        return {"ok": False, "error": "Kata sandi tidak cocok. Silakan coba lagi."}

    user_role = doc.get("role", "user")
    if expected_role and user_role != expected_role:
        msg = (
            "Akun ini bukan akun Guru / Administrator."
            if expected_role == "admin"
            else "Gunakan laman masuk Guru / Administrator untuk akun ini."
        )
        return {"ok": False, "error": msg}

    now = utc_now_iso()
    client = get_client()
    client[db_name][coll_name].update_one(
        {"username": u}, {"$set": {"lastLogin": now}}
    )
    doc["lastLogin"] = now

    return {
        "ok": True,
        "user": _sanitize_user(doc, include_save=False),
        "saveData": doc.get("saveData"),
    }


def create_user(
    username: str,
    name: str,
    password: str,
    role: str = "user",
    kelas: str = "",
):
    """Validate and insert a new admin or student account into the appropriate MongoDB database."""
    raw_u = username or ""
    u = raw_u.strip().lower()
    n = (name or "").strip()
    raw_p = password or ""
    p = raw_p.strip()
    r = "admin" if role == "admin" else "user"
    k = (kelas or "").strip().upper() if r == "user" else ""

    if not u:
        return {"ok": False, "error": "Gagal mendaftar: Username wajib diisi."}
    if " " in raw_u.strip():
        return {
            "ok": False,
            "error": "Gagal mendaftar: Username tidak boleh mengandung spasi.",
        }
    if len(u) < 3:
        return {
            "ok": False,
            "error": f"Gagal mendaftar: Username terlalu pendek ({len(u)} karakter, minimal 3 karakter).",
        }
    if len(u) > 30:
        return {
            "ok": False,
            "error": "Gagal mendaftar: Username terlalu panjang (maksimal 30 karakter).",
        }
    if not USERNAME_RE.match(u):
        return {
            "ok": False,
            "error": "Gagal mendaftar: Username hanya boleh berisi huruf, angka, titik (.), tanda hubung (-), atau garis bawah (_).",
        }
    if not n:
        return {"ok": False, "error": "Gagal mendaftar: Nama lengkap wajib diisi."}
    if len(n) < 2:
        return {"ok": False, "error": "Gagal mendaftar: Nama lengkap minimal 2 karakter."}
    if not raw_p:
        return {"ok": False, "error": "Gagal mendaftar: Kata sandi wajib diisi."}
    if raw_p != p:
        return {
            "ok": False,
            "error": "Gagal mendaftar: Kata sandi tidak boleh diawali atau diakhiri spasi.",
        }
    if len(p) < 4:
        return {
            "ok": False,
            "error": f"Gagal mendaftar: Kata sandi terlalu pendek ({len(p)} karakter, minimal 4 karakter).",
        }

    if r == "user":
        loc = get_student_location(k)
        if not loc:
            return {
                "ok": False,
                "error": "Gagal mendaftar: Kelas wajib dipilih dan harus valid (10A–10K, 11A–11K, atau 12A–12J).",
            }
        db_name, coll_name = loc
    else:
        db_name, coll_name = ADMIN_DB_NAME, ADMINS_COLLECTION

    if find_user_location(u):
        return {
            "ok": False,
            "error": f"Gagal mendaftar: Username '@{u}' sudah digunakan. Silakan pilih username lain.",
        }

    now = utc_now_iso()
    doc = {
        "username": u,
        "passwordHash": generate_password_hash(p),
        "name": n,
        "role": r,
        "kelas": k,
        "createdAt": now,
        "lastLogin": now if r == "user" else None,
    }
    if r == "user":
        doc["saveData"] = None

    client = get_client()
    try:
        client[db_name][coll_name].insert_one(doc)
        client[ADMIN_DB_NAME][USERS_INDEX_COLLECTION].update_one(
            {"username": u},
            {
                "$set": {
                    "username": u,
                    "db": db_name,
                    "collection": coll_name,
                    "role": r,
                    "kelas": k,
                }
            },
            upsert=True,
        )
    except DuplicateKeyError:
        return {
            "ok": False,
            "error": f"Gagal mendaftar: Username '@{u}' sudah digunakan. Silakan pilih username lain.",
        }

    return {"ok": True, "user": _sanitize_user(doc, include_save=False), "saveData": None}


def update_save_data(username: str, save_data) -> bool:
    """Persist game progress JSON onto the student's MongoDB document."""
    found = find_user_location(username)
    if not found:
        return False
    db_name, coll_name, doc = found
    if doc.get("role") == "admin":
        return False

    client = get_client()
    client[db_name][coll_name].update_one(
        {"username": doc["username"]},
        {"$set": {"saveData": save_data, "updatedAt": utc_now_iso()}},
    )
    return True


def reset_user_progress(username: str) -> bool:
    """Reset a student's case progress in MongoDB."""
    found = find_user_location(username)
    if not found:
        return False
    db_name, coll_name, doc = found
    client = get_client()
    client[db_name][coll_name].update_one(
        {"username": doc["username"]},
        {"$set": {"saveData": None, "updatedAt": utc_now_iso()}},
    )
    return True


def delete_user(username: str, actor_username: str = None):
    """Delete a user account from its grade/admin database and index."""
    u = (username or "").strip().lower()
    if actor_username and u == actor_username.strip().lower():
        return {
            "ok": False,
            "error": "Tidak dapat menghapus akun Anda sendiri saat sedang aktif.",
        }
    if u == "admin":
        return {"ok": False, "error": "Akun Administrator utama tidak dapat dihapus."}

    found = find_user_location(u)
    if not found:
        return {"ok": False, "error": "Akun tidak ditemukan."}

    db_name, coll_name, _ = found
    client = get_client()
    client[db_name][coll_name].delete_one({"username": u})
    client[ADMIN_DB_NAME][USERS_INDEX_COLLECTION].delete_one({"username": u})
    return {"ok": True}


def get_all_users(kelas_filter: str = None):
    """Fetch all admin and student documents (with saveData) across MongoDB databases."""
    client = get_client()
    if kelas_filter and kelas_filter.upper() in KELAS_OPTIONS:
        loc = get_student_location(kelas_filter)
        targets = [loc] if loc else []
    else:
        targets = list(_all_user_collections())

    def _fetch_collection(pair):
        db_n, col_n = pair
        docs = list(client[db_n][col_n].find({}))
        return [_sanitize_user(d, include_save=True) for d in docs]

    users = []
    with ThreadPoolExecutor(max_workers=12) as pool:
        for batch in pool.map(_fetch_collection, targets):
            users.extend(batch)
    return users
