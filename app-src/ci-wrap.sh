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
keep=[l for l in lines if any(k in l.lower() for k in ('error','failed','exception','caused by','what went wrong','> task'))][-25:]
msg='\n'.join(keep).replace('%','%25').replace('\r','').replace('\n','%0A')
print('::error::TAURIERR '+msg)
PYEOF
fi
exit $code
EOF
chmod +x node_modules/.bin/tauri
