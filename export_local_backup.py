"""Export one local Money Tracker account for import into the web app."""
from __future__ import annotations

import base64
import json
import sqlite3
from pathlib import Path

ROOT = Path(__file__).parent
DB_PATH = ROOT / "money.db"
RECEIPTS = ROOT / "receipts"
OUTPUT = ROOT / "moneywise-local-backup.json"
CATEGORY_TRANSLATIONS = {
    "Продукты": "Groceries", "Транспорт": "Transport", "Жильё": "Housing",
    "Кафе": "Dining", "Здоровье": "Health", "Развлечения": "Entertainment",
    "Одежда": "Clothing", "Подписки": "Subscriptions", "Зарплата": "Salary",
    "Другое": "Other",
}


def columns(connection: sqlite3.Connection, table: str) -> set[str]:
    return {row[1] for row in connection.execute(f"PRAGMA table_info({table})")}


def main() -> None:
    if not DB_PATH.exists():
        raise SystemExit(f"Local database not found: {DB_PATH}")
    connection = sqlite3.connect(f"file:{DB_PATH.as_posix()}?mode=ro", uri=True)
    user_columns = columns(connection, "users") if "users" in {
        row[0] for row in connection.execute("SELECT name FROM sqlite_master WHERE type='table'")
    } else set()
    user_id = None
    if "user_id" in columns(connection, "tx"):
        owners = [row[0] for row in connection.execute("SELECT DISTINCT user_id FROM tx WHERE user_id IS NOT NULL")]
        owners += [row[0] for row in connection.execute("SELECT DISTINCT user_id FROM goal WHERE user_id IS NOT NULL")]
        owners = list(dict.fromkeys(owners))
        owners = [owner for owner in owners if owner is not None]
        if len(owners) > 1:
            if not user_columns:
                raise SystemExit("The local database has multiple accounts but no users table to choose from.")
            available = connection.execute("SELECT id, username FROM users ORDER BY username").fetchall()
            print("Local accounts:")
            for index, (_, username) in enumerate(available, 1):
                print(f"  {index}. {username}")
            choice = input("Export which account number? ").strip()
            try:
                user_id = available[int(choice) - 1][0]
            except (ValueError, IndexError):
                raise SystemExit("Choose a valid account number.")
        elif owners:
            user_id = owners[0]

    tx_columns = columns(connection, "tx")
    has_tx_owner = "user_id" in tx_columns and user_id is not None
    tx_sql = "SELECT id,date,kind,category,amount,note,receipt FROM tx"
    tx_args: tuple = ()
    if has_tx_owner:
        tx_sql += " WHERE user_id=?"
        tx_args = (user_id,)
    tx_sql += " ORDER BY date,id"
    transactions = []
    for tx_id, day, kind, category, amount, note, receipt_name in connection.execute(tx_sql, tx_args):
        attachment = None
        receipt_path = RECEIPTS / (receipt_name or "")
        if receipt_name and receipt_path.is_file():
            attachment = {
                "name": receipt_path.name,
                "mime_type": {
                    ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
                    ".webp": "image/webp", ".pdf": "application/pdf", ".heic": "image/heic",
                }.get(receipt_path.suffix.lower(), "application/octet-stream"),
                "base64": base64.b64encode(receipt_path.read_bytes()).decode("ascii"),
            }
        transactions.append({
            "id": tx_id, "date": day,
            "kind": "Income" if kind in ("Income", "Доход") else "Expense",
            "category": CATEGORY_TRANSLATIONS.get(category, category),
            "amount": amount, "note": note or "", "receipt": attachment,
        })

    category_columns = columns(connection, "cat")
    category_sql = "SELECT name FROM cat"
    category_args: tuple = ()
    if "user_id" in category_columns and user_id is not None:
        category_sql += " WHERE user_id=?"
        category_args = (user_id,)
    categories = sorted({CATEGORY_TRANSLATIONS.get(row[0], row[0]) for row in connection.execute(category_sql, category_args)})

    goal_columns = columns(connection, "goal")
    goal_sql = "SELECT id,name,target,saved FROM goal"
    goal_args: tuple = ()
    if "user_id" in goal_columns and user_id is not None:
        goal_sql += " WHERE user_id=?"
        goal_args = (user_id,)
    goals = [{"id": row[0], "name": row[1], "target": row[2], "saved": row[3]}
             for row in connection.execute(goal_sql, goal_args)]
    connection.close()

    backup = {
        "format": "moneywise-local-backup-v1",
        "categories": [{"name": name} for name in categories],
        "transactions": transactions,
        "goals": goals,
    }
    OUTPUT.write_text(json.dumps(backup, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Exported {len(transactions)} transactions, {len(goals)} goals, and {len(categories)} categories.")
    print(f"Backup created: {OUTPUT}")
    print("This file can contain private notes and receipt images. Do not commit or share it publicly.")


if __name__ == "__main__":
    main()
