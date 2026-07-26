#!/bin/bash
PAGES=("home" "report" "track" "map" "schedule" "recycling-guide" "recycling-centers" "community" "about" "contact" "login" "register" "dashboard" "admin/index" "admin/reports" "admin/users" "admin/schedules" "admin/centers" "admin/messages" "admin/analytics")

for PAGE in "${PAGES[@]}"; do
  # Convert kabab-case to PascalCase for component name
  COMP_NAME=$(echo "$PAGE" | sed -r 's/(^|-)([a-z])/\U\2/g' | sed 's/\//_/g')
  
  cat << INNER_EOF > artifacts/wastewise/src/pages/$PAGE.tsx
export default function ${COMP_NAME}Page() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold font-display mb-6">${COMP_NAME}</h1>
      <p>This is the ${COMP_NAME} page.</p>
    </div>
  );
}
INNER_EOF
done
