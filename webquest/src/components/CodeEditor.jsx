import { Play, CheckCircle } from "lucide-react";

function CodeEditor() {
  return (
    <section
      className="
      mt-8

      rounded-3xl

      overflow-hidden

      border
      border-white/10

      bg-[#111111]
      "
    >

      {/* Header */}

      <div
        className="
        flex
        items-center
        justify-between

        px-6
        py-4

        border-b
        border-white/10

        bg-[#191919]
        "
      >

        <div>

          <h2
            className="
            text-xl
            font-cinzel
            text-white
            "
          >
            HTML Editor
          </h2>

          <p
            className="
            text-gray-400
            text-sm
            "
          >
            Restore the Ancient Scroll
          </p>

        </div>

        <div className="flex gap-3">

          <button
            className="
            flex
            items-center
            gap-2

            px-5
            py-2

            rounded-xl

            bg-blue-600
            hover:bg-blue-500

            text-white

            transition
            "
          >
            <Play size={18} />

            Run
          </button>

          <button
            className="
            flex
            items-center
            gap-2

            px-5
            py-2

            rounded-xl

            bg-emerald-600
            hover:bg-emerald-500

            text-white

            transition
            "
          >
            <CheckCircle size={18} />

            Submit
          </button>

        </div>

      </div>

      {/* Editor */}

      <textarea
        spellCheck={false}
        className="
        w-full
        h-[450px]

        bg-[#0d1117]

        text-green-300

        font-mono

        text-[15px]

        p-6

        outline-none

        resize-none
        "
        defaultValue={`<!DOCTYPE html>
<html>

<head>

    <title></title>

</head>

<body>

</body>

</html>`}
      />

    </section>
  );
}

export default CodeEditor;