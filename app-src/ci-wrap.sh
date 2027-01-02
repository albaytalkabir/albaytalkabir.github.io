#!/bin/sh
[ -n "$CI" ] || exit 0
[ -e node_modules/@tauri-apps/cli/tauri.js ] || exit 0
rm -f node_modules/.bin/tauri
cat > node_modules/.bin/tauri <<'EOF'
#!/bin/bash
node "$(dirname "$0")/../@tauri-apps/cli/tauri.js" "$@" > /tmp/tauri-build.log 2>&1
code=$?
cat /tmp/tauri-build.log
if [ $code -ne 0 ]; then
  python3 - <<'PYEOF'
import pathlib
lines=pathlib.Path('/tmp/tauri-build.log').read_text(errors='replace').splitlines()
idx=[i for i,l in enumerate(lines) if 'What went wrong' in l]
keep=lines[idx[-1]:idx[-1]+30] if idx else lines[-30:]
msg='\n'.join(keep).replace('%','%25').replace('\r','').replace('\n','%0A')
print('::error::TAURIERR '+msg)
PYEOF
fi
exit $code
EOF
chmod +x node_modules/.bin/tauri
