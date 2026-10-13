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
remote_target = os.getenv("FTP_REMOTE_DIR", "/domains/realcloudprojects.io/nodejs/dist")

if not host or not user or not passwd:
    print("❌ Missing FTP_HOST, FTP_USER, or FTP_PASSWORD environment variables.")
    sys.exit(1)

print(f"Connecting to FTP {host}:{port} user={user} target={remote_target}...", flush=True)

ftp = ftplib.FTP()
ftp.connect(host, port, timeout=30)
ftp.login(user, passwd)
ftp.set_pasv(True)
print(f"✅ Logged in. Initial PWD: {ftp.pwd()}", flush=True)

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
                print(f"Created remote dir: {current}", flush=True)
            except Exception as e:
                print(f"Could not create dir {current}: {e}", flush=True)

dist_folder = os.path.abspath("dist")
if not os.path.exists(dist_folder):
    print(f"❌ Local dist folder not found at {dist_folder}", flush=True)
    sys.exit(1)

print(f"\n📦 Uploading {dist_folder} -> {remote_target} ...", flush=True)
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
            print(f"  Uploading: {rel_path}/{file} -> {target_dir}/{file}", flush=True)
            ftp.storbinary(f"STOR {file}", f)
            uploaded_count += 1

ftp.quit()
print(f"\n🎉 Successfully deployed {uploaded_count} files via FTP to {remote_target}!", flush=True)
