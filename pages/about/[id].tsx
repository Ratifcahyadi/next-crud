import React from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'

const AboutIdPage: React.FC = () => {
    const router = useRouter()
    const { id } = router.query

    if (!id) return <div style={{ padding: 20 }}>Loading...</div>

    const displayId = Array.isArray(id) ? id.join('/') : id

    return (
        <div style={{ padding: 20 }}>
            <h1 className="font-bold text-2xl text-pink-500">About — Dynamic Page</h1>
            <p className="text-blue-500">
                Parameter <strong>id</strong>: {displayId}
            </p>
            <p>
                <Link href="/about">Back to About</Link>
            </p>
        </div>
    )
}

export default AboutIdPage
