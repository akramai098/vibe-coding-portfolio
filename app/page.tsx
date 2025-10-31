"use client";
import Image from "next/image";

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-gray-100 py-10 px-6">
      <h1 className="text-4xl font-bold text-center mb-10 text-blue-700">
        🚀 Vibe Coding Portfolio
      </h1>
      <p className="text-center text-gray-600 mb-12">
        Your AI Engineer Internship Journey Showcase | Built with Next.js + Tailwind
      </p>

      {/* === TASK 1 === */}
      <section className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          Task 1: Data Science with Dr. Reza (Harvard/MIT Labs)
        </h2>
        <p className="text-gray-700 mb-3">
          Completed the “Data Science with GenAI Analytics: Python + Hugging Face” course instructed by Dr. Reza.
          Gained hands-on experience in data preprocessing, model building, and Hugging Face Transformers.
        </p>
        <p className="text-gray-700 mb-3">
          🧩 Tools Used: Python, Pandas, NumPy, Hugging Face, Scikit-learn
        </p>
        <p className="text-gray-700 mb-3">
          📜 Summary: Successfully completed the course and submitted ratings and feedback as proof.
        </p>
        <Image
          src="/images/task1.png"
          alt="Task 1 Screenshot"
          width={800}
          height={400}
          className="rounded-lg shadow-md mb-4"
        />
      </section>

      {/* === TASK 2 === */}
      <section className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          Task 2: Professional Video Profile
        </h2>
        <p className="text-gray-700 mb-3">
          Created a professional video introducing myself, my AI skills, and projects using AI video enhancement tools.
        </p>
        <p className="text-gray-700 mb-3">
          🧩 Tools Used: Descript, Synthesia, Canva, CapCut
        </p>
        <p className="text-gray-700 mb-3">
          📜 Summary: Video profile made interview-ready and uploaded on Odoo.
        </p>
        <video
          src="/videos/task2.mp4"
          controls
          className="rounded-lg shadow-md mb-4 w-full max-w-2xl"
        />
      </section>

      {/* === TASK 3 === */}
      <section className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          Task 3: Vibe Coding Course
        </h2>
        <p className="text-gray-700 mb-3">
          Completed the Vibe Coding course focusing on AI automation and coding workflows.
        </p>
        <p className="text-gray-700 mb-3">
          🧩 Tools Used: Python, VS Code, GitHub, Google Colab
        </p>
        <p className="text-gray-700 mb-3">
          📜 Summary: Submitted feedback and ratings proof via helpdesk ticket.
        </p>
        <Image
          src="/images/task3.png"
          alt="Task 3 Screenshot"
          width={800}
          height={400}
          className="rounded-lg shadow-md mb-4"
        />
      </section>

      {/* === TASK 4 === */}
      <section className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          Task 4: Automation Arena
        </h2>
        <p className="text-gray-700 mb-3">
          Designed a workflow automation system integrating AI chatbots with LinkedIn posting and Google Sheets data storage.
        </p>
        <p className="text-gray-700 mb-3">
          🧩 Tools Used: Zapier, OpenAI API, Google Sheets API, Next.js
        </p>
        <p className="text-gray-700 mb-3">
          📜 Summary: Built an end-to-end automation pipeline for content generation and posting.
        </p>
        <video
          src="/videos/task4.mp4"
          controls
          className="rounded-lg shadow-md mb-4 w-full max-w-2xl"
        />
      </section>

      {/* === TASK 5 === */}
      <section className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          Task 5: AI Agent
        </h2>
        <p className="text-gray-700 mb-3">
          Developed an AI agent using LangChain for automated resume generation and structured outputs.
        </p>
        <p className="text-gray-700 mb-3">
          🧩 Tools Used: LangChain, OpenAI, Python, Node.js
        </p>
        <p className="text-gray-700 mb-3">
          📜 Summary: Implemented AI-driven pipeline to automate document generation.
        </p>
        <video
          src="/videos/task5.mp4"
          controls
          className="rounded-lg shadow-md mb-4 w-full max-w-2xl"
        />
      </section>

      {/* === TASK 6 === */}
      <section className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          Task 6: AI Influencer Tracker
        </h2>
        <p className="text-gray-700 mb-3">
          Created a tracker that monitors top AI influencers using APIs and data analytics.
        </p>
        <p className="text-gray-700 mb-3">
          🧩 Tools Used: Python, Twitter API, Streamlit
        </p>
        <p className="text-gray-700 mb-3">
          📜 Summary: Built dashboards to analyze engagement and performance metrics.
        </p>
        <Image
          src="/images/task6.png"
          alt="Task 6 Screenshot"
          width={800}
          height={400}
          className="rounded-lg shadow-md mb-4"
        />
      </section>

      {/* === TASK 7 === */}
      <section className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          Task 7: Stack Showdown — MERN vs Next.js, Remix, Astro
        </h2>
        <p className="text-gray-700 mb-3">
          Compared and benchmarked AI application performance across MERN, Next.js, Remix, and Astro stacks.
        </p>
        <p className="text-gray-700 mb-3">
          🧩 Tools Used: MongoDB, Express, React, Node, Next.js, Astro
        </p>
        <p className="text-gray-700 mb-3">
          📜 Summary: Analyzed performance, scalability, and developer experience.
        </p>
        <a
          href="/pdfs/task7.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline font-medium"
        >
          📄 View Report (PDF)
        </a>
      </section>

      {/* === TASK 8 === */}
      <section className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          Task 8: AI Content Forge — SEO-Friendly Technical Writing
        </h2>
        <p className="text-gray-700 mb-3">
          Wrote optimized AI-powered technical blogs for the ORANTS website using keyword and NLP-based analysis.
        </p>
        <p className="text-gray-700 mb-3">
          🧩 Tools Used: ChatGPT, SurferSEO, Grammarly
        </p>
        <p className="text-gray-700 mb-3">
          📜 Summary: Published multiple SEO-optimized technical write-ups.
        </p>
        <a
          href="/pdfs/task8.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline font-medium"
        >
          📄 View Article (PDF)
        </a>
      </section>

      {/* === TASK 9 === */}
      <section className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          Task 9: Vibe Coding Sprint — Mobile App
        </h2>
        <p className="text-gray-700 mb-3">
          Built a mobile app prototype using AI Vibe Coding framework for rapid app creation.
        </p>
        <p className="text-gray-700 mb-3">
          🧩 Tools Used: React Native, TensorFlow Lite, Next.js
        </p>
        <p className="text-gray-700 mb-3">
          📜 Summary: Created a cross-platform mobile AI app prototype and demoed the results.
        </p>
        <Image
          src="/images/task9.png"
          alt="Task 9 Screenshot"
          width={800}
          height={400}
          className="rounded-lg shadow-md mb-4"
        />
      </section>

      {/* === TASK 10 === */}
      <section className="bg-white p-6 rounded-2xl shadow-lg mb-12">
        <h2 className="text-2xl font-semibold text-blue-600 mb-2">
          Task 10: Viral Replicator
        </h2>
        <p className="text-gray-700 mb-3">
          Developed an AI-powered content replication tool that mimics viral trends across social platforms.
        </p>
        <p className="text-gray-700 mb-3">
          🧩 Tools Used: Next.js, OpenAI API, YouTube Data API, Python
        </p>
        <p className="text-gray-700 mb-3">
          📜 Summary: Automated analysis and recreation of trending video formats.
        </p>
        <video
          src="/videos/task10.mp4"
          controls
          className="rounded-lg shadow-md mb-4 w-full max-w-2xl"
        />
      </section>

      <footer className="text-center text-gray-500 text-sm mt-10">
        © 2025 Vibe Coding Portfolio | Built with Next.js + Tailwind
      </footer>
    </main>
  );
}
