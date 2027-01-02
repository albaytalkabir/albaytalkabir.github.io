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
  grep -iE "error|failed|exception|caused by" /tmp/tauri-build.log | tail -6 | while IFS= read -r line; do echo "::error::TAURIERR $line"; done
  tail -4 /tmp/tauri-build.log | while IFS= read -r line; do echo "::error::TAURITAIL $line"; done
fi
exit $code
EOF
chmod +x node_modules/.bin/tauri
