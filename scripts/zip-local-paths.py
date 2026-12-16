"""Print zip!member for every ZIP member containing a machine-local path (same rule as scripts/local-paths.mjs)."""
import re, sys, zipfile
pat = re.compile(rb"(?<![A-Za-z0-9_.\-])(?:/workspace/(?=[A-Za-z0-9])|/home/box(?=[/\s\"'])|/cursor/stores/(?=[A-Za-z0-9]))|notion\.so/|app\.notion\.com")
for p in sys.stdin.read().split("\n"):
    if not p:
        continue
    z = zipfile.ZipFile(p)
    for m in z.namelist():
        if pat.search(z.read(m)):
            print(p + "!" + m)
