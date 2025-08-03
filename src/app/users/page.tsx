// app/users/page.tsx
'use client'
import Link from 'next/link'

export default function UsersPage() {
  const users = [1, 2, 3]
  return (
    <div>
      <h1>User List</h1>
      {users.map((id) => (
        <div key={id}>
          {/* Navigate to /users/id but intercepted route shows modal */}
          <Link href={`/users/${id}`}>{`Open User ${id}`}</Link>
        </div>
      ))}
    </div>
  )
}
