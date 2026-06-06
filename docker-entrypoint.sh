#!/bin/sh

set -e

echo "🚀 Starting Cloud ERP Application..."
echo "Environment: $NODE_ENV"
echo "Port: $NITRO_PORT"

# Wait for any required services (database, etc.) if needed
# Example:
# wait_for_db() {
#   echo "⏳ Waiting for database..."
#   while ! nc -z $DB_HOST $DB_PORT; do
#     sleep 1
#   done
#   echo "✅ Database is ready"
# }
# wait_for_db

# Run migrations if needed
# npm run migrate

# Start application
exec node "$@"
