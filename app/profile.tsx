"use client";
import { useRef, } from "react";
import { Button } from "@/components/ui/button";
import { AddTodoForm } from "@/components/add-todo-form";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { deleteByDay, deleteById } from "@/server/todos";

interface Todo {
  todoData: unknown;
  id: string;
  title: string;
  completed: boolean;
}

export default function Profile(todoData:Todo ) {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const refImage = useRef<HTMLInputElement>(null);

  // if (session==null) {
  //   router.push("/auth/login");
  // }

  if (isPending) {
    return <div>Loading...</div>;
  }


  const handleToggleTodo = (id: string) => {
   
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      const result = await deleteById(id);
      router.refresh()
      return result
      
    } catch (error) {
      throw error
    }
  };

  const handleUpload = async () => {
    if (
      refImage.current &&
      refImage.current.files &&
      refImage.current.files[0]
    ) {
      const file = refImage.current.files[0];
      await authClient.updateUser({
        image: URL.createObjectURL(file),
      });
    }
  };

 
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-start justify-start py-32 px-16 bg-white dark:bg-black gap-8">
        {session ? (
          <>
            <div className="w-full mb-4">
              <div className="bg-linear-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white shadow-lg">
                <p className="text-sm font-medium opacity-90">Welcome back,</p>
                <h1 className="text-3xl font-bold mt-1">{session.user.name}</h1>
                <Image
                  src={session.user.image || "/globe.svg"}
                  alt="Profile Image"
                  width={64}
                  height={64}
                  className="rounded-full mt-2"
                />
                <p className="text-sm mt-3 opacity-75">
                  Ready to tackle your todos?
                </p>
              </div>
            </div>

            <div className="flex items-center">
              <Input
                ref={refImage}
                type="file"
                width={64}
                height={64}
                className="rounded-full mt-2"
              />
              <Button
                variant={"default"}
                onClick={handleUpload}
                className="bg-green-700 text-white"
              >
                upload
              </Button>
            </div>

            <div className="mt-auto">
              <Button
                variant={"destructive"}
                onClick={async () => {
                  await authClient.signOut();
                  router.push("/auth/login");
                }}
              >
                log out
              </Button>
            </div>

            <div className="w-full">
              <h2 className="text-2xl font-bold mb-6">My Todos</h2>
              <AddTodoForm />

              {Array.isArray(todoData.todoData) && todoData.todoData.length > 0 && (
                <div className="mt-8 space-y-2">
                  {(todoData.todoData as Todo[]).map((todo) => (
                    <div
                      key={todo.id}
                      className="flex items-center gap-3 p-3 bg-zinc-100 dark:bg-zinc-900 rounded-lg"
                    >
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => handleToggleTodo(todo.id)}
                        className="w-4 h-4"
                      />
                      <span
                        className={`flex-1 ${
                          todo.completed
                            ? "line-through text-zinc-500"
                            : "text-zinc-900 dark:text-zinc-100"
                        }`}
                      >
                        {todo.title}
                      </span>
                      <button
                        onClick={() => handleDeleteTodo(todo.id)}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        Delete
                      </button>
                      
                      <Input type="date" onChange={async(e)=>{
                        e.preventDefault();
                        const day = e.currentTarget.valueAsDate
                        if (day) {
                          const result = await deleteByDay(day)
                          console.log(day,)
                          router.refresh()
                          return result;
                        }

                      }}  className="max-w-xs"/>
                    </div>
                  ))}
                </div>
              )}
              {Array.isArray(todoData.todoData) && todoData.todoData.length === 0 && (
                <p className="text-zinc-500 text-center py-8">
                  No todos yet. Add one to get started!
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <p>You are not logged in.</p>
            <div className="mt-auto">
              <Button
                variant={"destructive"}
                onClick={() => {
                  authClient.signOut();
                  router.push("/auth/login");
                }}
              >
                login
              </Button>
            </div>
          </>
        )}
      </main>
<pre className="bg-linear-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-amber-400 rounded-xl p-6 shadow-lg overflow-x-auto text-sm leading-relaxed border border-zinc-700">
  <code className="whitespace-pre-wrap">
    {JSON.stringify(todoData, null, 2)}
  </code>
</pre>
    </div>
  );
}
