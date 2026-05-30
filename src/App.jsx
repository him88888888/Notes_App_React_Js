import React, { useState } from 'react'

const App = () => {
  const [title, settitle] = useState('')
  const [detail, setdetail] = useState('')
  const [task, setTask] = useState([])

  const submitHandeler = (e) => {
    e.preventDefault()

    if (!title.trim() || !detail.trim()) return

    const copyTask = [...task]
    copyTask.push({ title, detail })
    setTask(copyTask)

    settitle('') 
    setdetail('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    setTask(copyTask)
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-100 via-cyan-100 to-sky-200 lg:flex">

      {/* Left Side */}
      <div className="lg:w-[40%] p-6 lg:p-10 flex items-center">

        <div className="w-full max-w-xl bg-white rounded-3xl p-8 shadow-2xl shadow-emerald-200/60 border border-white">

          <div className="mb-8">
            <h1 className="text-4xl font-black text-gray-800">
              My Notes ✍️
            </h1>

            <p className="text-gray-500 mt-2">
              Capture ideas, reminders and thoughts.
            </p>
          </div>

          <form
            onSubmit={submitHandeler}
            className="flex flex-col gap-5"
          >
            <input
              type="text"
              placeholder="Note Title"
              value={title}
              onChange={(e) => settitle(e.target.value)}
              className="w-full px-5 py-4 rounded-2xl border-2 border-emerald-100 bg-emerald-50/50 outline-none focus:border-emerald-400 transition-all"
            />

            <textarea
              placeholder="Write something amazing..."
              value={detail}
              onChange={(e) => setdetail(e.target.value)}
              className="w-full h-40 resize-none px-5 py-4 rounded-2xl border-2 border-emerald-100 bg-emerald-50/50 outline-none focus:border-emerald-400 transition-all"
            />

            <button
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg shadow-emerald-300"
            >
              Add Note
            </button>
          </form>

        </div>
      </div>

      {/* Right Side */}
      <div className="lg:w-[60%] p-6 lg:p-10">

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-black text-gray-800">
            Recent Notes
          </h2>

          <div className="bg-white px-4 py-2 rounded-full shadow-md">
            <span className="font-bold text-emerald-600">
              {task.length}
            </span>
            <span className="text-gray-500 ml-1">
              Notes
            </span>
          </div>
        </div>

        {task.length === 0 ? (
          <div className="h-[70vh] flex items-center justify-center">
            <div className="bg-white px-10 py-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-700">
                No Notes Yet 📒
              </h3>
              <p className="text-gray-500 mt-2">
                Add your first note to get started.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">

            {task.map((elem, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-5 shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:rotate-1 transition-all duration-300 flex flex-col justify-between min-h-60"
              >
                <div>
                  <h3 className="text-xl font-bold text-gray-800 wrap-break-words">
                    {elem.title}
                  </h3>

                  <div className="w-12 h-1 bg-emerald-400 rounded-full my-3"></div>

                  <p className="text-gray-600 leading-relaxed wrap-break-words">
                    {elem.detail}
                  </p>
                </div>

                <button
                  onClick={() => deleteNote(idx)}
                  className="mt-6 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl transition-all duration-300 active:scale-95"
                >
                  Delete
                </button>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  )
}

export default App