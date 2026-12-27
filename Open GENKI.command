#!/bin/zsh
cd "$(dirname "$0")"
PORT=8768
python3 -m http.server "$PORT" --bind 127.0.0.1 &
SERVER=$!
trap 'kill "$SERVER" 2>/dev/null' EXIT INT TERM
sleep 1
open "http://127.0.0.1:$PORT/"
wait "$SERVER"
