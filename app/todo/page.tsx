import { createTask, deleteTask, editTask, getTasks } from "@/lib/tasks";

export default async function TodoPage() {
    const tasks = await getTasks();
    const doneCount = tasks.filter((t) => t.done).length;

    return (
        <section className="max-w-2xl mx-auto py-10 px-4">
            <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    My tasks
                </h1>
            </div>

            {/* Add a task */}
            <form
                action={createTask}
                className="flex gap-2 bg-white rounded-2xl shadow border border-slate-100 p-3 mb-6"
            >
                <input
                    name="title"
                    required
                    placeholder="New task..."
                    className="flex-1 border border-slate-300 rounded-lg px-3 py-2
                               focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent"
                />
                <button className="bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg px-4 py-2 transition-colors">
                    Add
                </button>
            </form>

            {/* Task list */}
            {tasks.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-100 shadow p-8 text-center text-slate-500">
                    No tasks yet. Add your first one above.
                </div>
            ) : (
                <ul className="flex flex-col gap-3">
                    {tasks.map((task) => (
                        <li
                            key={task.id}
                            className="flex items-center gap-3 bg-white rounded-2xl border border-slate-100 shadow p-3
                                       hover:shadow-lg transition-shadow"
                        >
                            {/* Edit form */}
                            <form action={editTask} className="flex flex-1 items-center gap-3">
                                <input type="hidden" name="id" value={task.id} />
                                <input
                                    type="checkbox"
                                    name="done"
                                    defaultChecked={task.done}
                                    className="peer h-5 w-5 accent-blue-900"
                                />
                                <input
                                    name="title"
                                    defaultValue={task.title}
                                    required
                                    className="flex-1 border border-slate-300 rounded-lg px-3 py-1.5
                                               focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-transparent
                                               peer-checked:text-slate-400 peer-checked:line-through"
                                />
                                <button className="bg-blue-900 hover:bg-blue-800 text-white text-sm font-medium rounded-lg px-3 py-1.5 transition-colors">
                                    Save
                                </button>
                            </form>

                            {/* Delete form */}
                            <form action={deleteTask.bind(null, task.id)}>
                                <button className="border border-red-200 text-red-600 hover:bg-red-50 text-sm font-medium rounded-lg px-3 py-1.5 transition-colors">
                                    Delete
                                </button>
                            </form>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}