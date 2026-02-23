"use server";
import { db } from "@/drizzle/db";
import { Todo, todo } from "@/drizzle/schema";
import { and, gte, lt, lte, eq, } from "drizzle-orm";


export async function getAllTodos() {
  try {
    const todos = await db.select().from(todo);
    return todos;
  } catch (error) {
    console.error("Error fetching todos:", error);
    throw error;
  }
}

export async function addTodo(todoData: {
  title: string;
  userId: string;
}) {
    try{
     await db.insert(todo).values(todoData);
    }catch (error) {
    console.error("Error deleting todos by month:", error);
    throw error;
  }
}



export async function update(id:string) {
    try {
       const update =  await db.update(todo).set({id})
       return update;
    } catch (error) {
        console.error("Somthing wents wrong while updating", error);
        throw error
    }
}


export async function deleteByMonth(from: string, to: string) {
  try {
    await db
      .delete(todo)
      .where(
        and(
          gte(todo.createdAt, new Date(from)),
          lte(todo.createdAt, new Date(to)),
        ),
      );
  } catch (error) {
    console.error("Error deleting todos by month:", error);
    throw error;
  }
}

export async function deleteByDay(day: Date) {
    
  try {
    const now = new Date(day);

// start of today (UTC)
const startOfTodayUTC = new Date(
  Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  )
);

// start of tomorrow (UTC)
const startOfTomorrowUTC = new Date(
  Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1
  )
);

await db.delete(todo).where(
  and(
    gte(todo.createdAt, startOfTodayUTC),
    lt(todo.createdAt, startOfTomorrowUTC)
  )
);
  } catch (error) {
    console.error("Error deleting todos by day:", error);
    throw error;
  }
}


export async function deleteById(id: string) {
  try {
    await db.delete(todo).where(eq(todo.id, id));
  } catch (error) {
    console.error("Error deleting todo by ID:", error);
    throw error;
  }
}
