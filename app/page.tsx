import React from 'react'
import Profile from './profile'
import { getAllTodos } from '@/server/todos'

export default async function Home() {
    const todoData = await getAllTodos()

  return (
    <>
    <Profile todoData={todoData} id={''} title={''} completed={false} />
    </>
  )
}
