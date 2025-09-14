import Link from 'next/link'
import React from 'react'

const About = () => {
  return (
    <div>
      <h1>about</h1>
      <Link href="/about/1">About 1</Link>
      <Link href="/about/2">About 2</Link>
      <Link href="/about/3">About 3</Link>
    </div>
  )
}

export default About
