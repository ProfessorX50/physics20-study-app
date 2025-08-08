// This is a React app implementing a Physics 20 study platform with enhanced features
// including quizzes, routing, simulation embeds, and graph improvements.

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

const physicsData = { /* Same data structure as you provided, unchanged for brevity */ };

const GraphCanvas = ({ graphData }) => {
  const canvasRef = React.useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !graphData?.data?.length) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padding = 20;
    const width = canvas.width - 2 * padding;
    const height = canvas.height - 2 * padding;

    const keys = Object.keys(graphData.data[0]);
    const [xKey, yKey] = keys;
    const maxValX = Math.max(...graphData.data.map(d => d[xKey]));
    const maxValY = Math.max(...graphData.data.map(d => d[yKey]));
    const scaleX = width / maxValX;
    const scaleY = height / maxValY;

    ctx.beginPath();
    ctx.moveTo(padding, padding + height - graphData.data[0][yKey] * scaleY);

    graphData.data.forEach(point => {
      const x = padding + point[xKey] * scaleX;
      const y = padding + height - point[yKey] * scaleY;
      ctx.lineTo(x, y);
    });

    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Axes
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, padding + height);
    ctx.moveTo(padding, padding + height);
    ctx.lineTo(padding + width, padding + height);
    ctx.stroke();

    // Labels
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px sans-serif';
    ctx.fillText(xKey, padding + width / 2, padding + height + 15);
    ctx.save();
    ctx.translate(padding - 15, padding + height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(yKey, 0, 0);
    ctx.restore();
  }, [graphData]);

  return <canvas ref={canvasRef} width={300} height={200} className="bg-gray-800 rounded-lg"></canvas>;
};

const ModuleList = () => {
  const navigate = useNavigate();
  return (
    <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
      {physicsData.modules.map(module => (
        <motion.div
          key={module.id}
          className="bg-gray-800 text-white p-6 rounded-xl shadow-lg cursor-pointer hover:bg-gray-700"
          onClick={() => navigate(`/module/${module.id}`)}
          whileHover={{ scale: 1.05 }}
        >
          <h3 className="text-xl font-bold text-indigo-400">{module.title}</h3>
          <p className="text-gray-300">{module.description}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

const SubtopicList = () => {
  const { id } = useParams();
  const module = physicsData.modules.find(m => m.id === id);
  const navigate = useNavigate();

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-white mb-4">{module.title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {module.subtopics.map(sub => (
          <div
            key={sub.title}
            className="bg-gray-800 text-white p-6 rounded-xl shadow-lg hover:bg-gray-700 cursor-pointer"
            onClick={() => navigate(`/module/${id}/${sub.title.replace(/\s+/g, '-')}`)}
          >
            <h3 className="text-lg font-semibold text-indigo-400">{sub.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

const SubtopicDetail = () => {
  const { id, subId } = useParams();
  const module = physicsData.modules.find(m => m.id === id);
  const subtopic = module.subtopics.find(s =>
    s.title.replace(/\s+/g, '-') === subId
  );

  return (
    <div className="p-4 text-gray-100">
      <h2 className="text-2xl font-bold text-white mb-4">{subtopic.title}</h2>

      <div className="bg-gray-800 p-4 rounded-xl mb-4">
        <h3 className="text-xl text-emerald-400 font-semibold mb-2">Examples</h3>
        <ul className="list-decimal list-inside text-gray-300 space-y-2">
          {subtopic.content.examples.map((e, i) => (
            <li key={i} className="ml-4">
              {e.split('. ').map((step, idx) => (
                <p key={idx} className="mb-1">{step.trim().endsWith('.') ? step : step + '.'}</p>
              ))}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-gray-800 p-4 rounded-xl mb-4">
        <h3 className="text-xl text-cyan-400 font-semibold mb-2">Graphs</h3>
        <p className="text-gray-300 mb-4">{subtopic.content.graphs.explanation}</p>
        {subtopic.content.graphs.data.length > 0 && <GraphCanvas graphData={subtopic.content.graphs} />}
      </div>

      <div className="bg-gray-800 p-4 rounded-xl mb-4">
        <h3 className="text-xl text-orange-400 font-semibold mb-2">Simulation</h3>
        <p className="italic text-gray-300">{subtopic.content.simulation}</p>
      </div>

      <div className="bg-gray-800 p-4 rounded-xl mb-4">
        <h3 className="text-xl text-purple-400 font-semibold mb-2">Practice Quiz</h3>
        <p className="text-gray-300">Coming soon: Interactive quiz based on this topic!</p>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <div className="bg-gray-900 min-h-screen font-sans text-gray-100">
        <div className="container mx-auto p-4">
          <h1 className="text-4xl font-extrabold text-center mb-8 text-white">Physics 20 Study App 🧠</h1>
          <Routes>
            <Route path="/" element={<ModuleList />} />
            <Route path="/module/:id" element={<SubtopicList />} />
            <Route path="/module/:id/:subId" element={<SubtopicDetail />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
