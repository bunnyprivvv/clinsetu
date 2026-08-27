import shutil
import os
import subprocess

def deploy_root():
    print("Switching to gh-pages branch...")
    subprocess.run(["git", "checkout", "gh-pages"], check=True)

    dist_dir = os.path.join("frontend", "dist")
    print("Copying dist build files directly to root...")
    if os.path.exists(dist_dir):
        for item in os.listdir(dist_dir):
            src_item = os.path.join(dist_dir, item)
            dst_item = os.path.join(".", item)
            if os.path.isdir(src_item):
                if os.path.exists(dst_item):
                    shutil.rmtree(dst_item, ignore_errors=True)
                shutil.copytree(src_item, dst_item)
            else:
                shutil.copy2(src_item, dst_item)

    print("Adding and committing to gh-pages...")
    subprocess.run(["git", "add", "."], check=True)
    try:
        subprocess.run(["git", "commit", "-m", "Publish MediKiosk production build directly to root of gh-pages"], check=True)
    except Exception:
        print("Commit skipped if no changes")
    
    print("Pushing to GitHub gh-pages...")
    subprocess.run(["git", "push", "origin", "gh-pages", "--force"], check=True)
    
    print("Switching back to main branch...")
    subprocess.run(["git", "checkout", "main"], check=True)
    print("Deployment to gh-pages root complete!")

if __name__ == "__main__":
    deploy_root()
