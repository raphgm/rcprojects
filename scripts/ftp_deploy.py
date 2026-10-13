import os
import sys
import ftplib

try:
    import dotenv
    dotenv.load_dotenv()
except ImportError:
    pass

host = os.getenv("FTP_HOST")
user = os.getenv("FTP_USER")
passwd = os.getenv("FTP_PASSWORD")
port = int(os.getenv("FTP_PORT", "21"))
remote_dir = os.getenv("FTP_REMOTE_DIR", "rcprojects")

if not host or not user or not passwd:
    print("❌ Missing FTP_HOST, FTP_USER, or FTP_PASSWORD environment variables.")
    sys.exit(1)

print(f"Connecting to FTP {host}:{port} user={user}...")

ftp = ftplib.FTP()
ftp.connect(host, port, timeout=30)
ftp.login(user, passwd)
ftp.set_pasv(True)
print(f"✅ Logged in. Initial PWD: {ftp.pwd()}")

def list_names(path):
    try:
        ftp.cwd(path)
        return ftp.nlst()
    except Exception as e:
        return []

# Discover where server.js or projects_meta.json / assets live on the FTP server
target_dirs = set()

def scan_ftp(curr_path, depth=0):
    if depth > 4:
        return
    try:
        ftp.cwd(curr_path)
        entries = []
        ftp.retrlines("LIST", entries.append)
    except Exception as e:
        return

    names = []
    subdirs = []
    for line in entries:
        parts = line.split(None, 8)
        if len(parts) < 9:
            continue
        name = parts[8]
        if name in (".", "..", "node_modules", ".git", ".cache", ".npm"):
            continue
        names.append(name)
        if line.startswith("d"):
            subdirs.append(name)

    print(f"  [Scan depth={depth}] {curr_path} -> files/dirs: {names[:15]}")

    if "server.js" in names:
        dist_path = f"{curr_path.rstrip('/')}/dist"
        print(f"🎯 Found server.js in {curr_path} -> adding target {dist_path}")
        target_dirs.add(dist_path)

    if "projects_meta.json" in names or ("index.html" in names and "assets" in subdirs):
        print(f"🎯 Found built web root in {curr_path} -> adding target {curr_path}")
        target_dirs.add(curr_path)

    for d in subdirs:
        if d == "assets":
            continue
        next_path = f"{curr_path.rstrip('/')}/{d}"
        scan_ftp(next_path, depth + 1)

scan_ftp("/")

if not target_dirs:
    # Fallback to standard directories
    for candidate in [f"/{remote_dir}", "/public_html", "/domains/realcloudprojects.io/public_html", "/domains/realcloudprojects.io/nodejs/dist"]:
        try:
            ftp.cwd(candidate)
            target_dirs.add(candidate)
        except Exception:
            pass

if not target_dirs:
    target_dirs.add(f"/{remote_dir}")

print(f"🚀 Target directories to update: {sorted(target_dirs)}")

def ensure_dir(dir_path):
    dirs = [d for d in dir_path.split("/") if d]
    current = ""
    for d in dirs:
        current += "/" + d
        try:
            ftp.cwd(current)
        except ftplib.error_perm:
            try:
                ftp.mkd(current)
                print(f"Created remote dir: {current}")
            except Exception as e:
                print(f"Could not create dir {current}: {e}")

dist_folder = os.path.abspath("dist")
if not os.path.exists(dist_folder):
    print(f"❌ Local dist folder not found at {dist_folder}")
    sys.exit(1)

for remote_target in sorted(target_dirs):
    print(f"\n📦 Uploading {dist_folder} -> {remote_target} ...")
    uploaded_count = 0
    for root, dirs, files in os.walk(dist_folder):
        rel_path = os.path.relpath(root, dist_folder)
        if rel_path == ".":
            target_dir = remote_target
        else:
            target_dir = f"{remote_target.rstrip('/')}/{rel_path}".replace("\\", "/")

        ensure_dir(target_dir)
        ftp.cwd(target_dir)

        for file in files:
            if file.startswith(".DS_Store"):
                continue
            local_filepath = os.path.join(root, file)
            with open(local_filepath, "rb") as f:
                print(f"  Uploading: {rel_path}/{file} -> {target_dir}/{file}")
                ftp.storbinary(f"STOR {file}", f)
                uploaded_count += 1
    print(f"✅ Uploaded {uploaded_count} files to {remote_target}")

ftp.quit()
print("\n🎉 Successfully deployed via FTP to realcloudprojects.io!")
