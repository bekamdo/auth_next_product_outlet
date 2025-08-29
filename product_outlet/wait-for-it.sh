#!/usr/bin/env bash

# wait-for-it.sh: wait until a service is up and responding to TCP connections.

host="$1"
shift
cmd="$@"

echo "⏳ Waiting for $host..."

while ! nc -z $(echo $host | cut -d: -f1) $(echo $host | cut -d: -f2); do
  sleep 1
done

echo "✅ $host is available. Starting app..."
exec $cmd
